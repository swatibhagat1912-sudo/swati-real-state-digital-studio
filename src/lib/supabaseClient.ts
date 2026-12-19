import { createClient } from '@supabase/supabase-js';

const SUPABASE_PROJECT_ID = 'owfoszaskwdlcuothogw';
const SUPABASE_URL = (
  import.meta.env.VITE_SUPABASE_URL ||
  `https://${SUPABASE_PROJECT_ID}.supabase.co`
).trim();
const SUPABASE_PUBLISHABLE_KEY = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_28ZRtANRaqNhQBIXkPdHWQ_-qW73BB2'
).trim();

// Keep auth session tokens strictly in JS memory (never localStorage/sessionStorage)
const memoryStore = new Map<string, string>();
const inMemoryAuthStorage = {
  getItem: (key: string) => memoryStore.get(key) ?? null,
  setItem: (key: string, value: string) => {
    memoryStore.set(key, value);
  },
  removeItem: (key: string) => {
    memoryStore.delete(key);
  },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: inMemoryAuthStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export interface AppointmentPayload {
  full_name: string;
  email: string;
  phone: string | null;
  market: string;
  service: string;
  preferred_date: string | null;
  preferred_time: string;
  message: string;
  source: string;
}

export interface AppointmentRecord extends AppointmentPayload {
  id: string;
  created_at: string;
  status?: string;
}

export interface SaveAppointmentResult {
  ok: boolean;
  errorMessage?: string;
}

export async function saveAppointmentBooking(
  payload: AppointmentPayload
): Promise<SaveAppointmentResult> {
  try {
    const { error } = await supabase.from('appointments').insert([payload]);

    if (error) {
      return {
        ok: false,
        errorMessage: error.message || 'Unable to save appointment to database.',
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      errorMessage:
        err instanceof Error
          ? err.message
          : 'Network error while connecting to Supabase.',
    };
  }
}

export interface AdminSlotStatus {
  registered: boolean;
  setupRequired: boolean;
  errorMessage?: string;
}

export async function checkAdminSlotStatus(): Promise<AdminSlotStatus> {
  try {
    const { data, error } = await supabase.rpc('is_admin_registered');
    if (error) {
      const msg = error.message || '';
      const setupRequired =
        /is_admin_registered|schema cache|does not exist|could not find the function/i.test(
          msg
        );
      return { registered: false, setupRequired, errorMessage: msg };
    }
    return { registered: Boolean(data), setupRequired: false };
  } catch (err) {
    return {
      registered: false,
      setupRequired: false,
      errorMessage:
        err instanceof Error ? err.message : 'Unable to check admin status.',
    };
  }
}

export async function verifyIsCurrentUserAdmin(
  expectedUserId?: string
): Promise<boolean> {
  try {
    let userId = expectedUserId;
    if (!userId) {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();
      if (sessionError) return false;
      userId = sessionData.session?.user?.id;
    }
    if (!userId) return false;

    const { data, error } = await supabase
      .from('studio_admins')
      .select('id')
      .eq('id', userId)
      .maybeSingle();

    if (error || !data) return false;
    return data.id === userId;
  } catch {
    return false;
  }
}

export interface AdminAuthResult {
  ok: boolean;
  needsEmailConfirmation?: boolean;
  adminEmail?: string;
  errorMessage?: string;
}

export async function claimSingleAdminAccount(
  email: string,
  password: string
): Promise<AdminAuthResult> {
  try {
    const status = await checkAdminSlotStatus();
    if (status.setupRequired) {
      return {
        ok: false,
        errorMessage:
          'Admin database setup was not detected yet. Please run the Admin Setup SQL in your Supabase SQL Editor.',
      };
    }
    if (status.registered) {
      return {
        ok: false,
        errorMessage:
          'The single admin account has already been created. New registrations are locked.',
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    if (error) {
      return { ok: false, errorMessage: error.message };
    }

    if (!data.session) {
      return {
        ok: true,
        needsEmailConfirmation: true,
        adminEmail: email.trim(),
      };
    }

    const { error: claimError } = await supabase.rpc('claim_first_admin');
    if (claimError) {
      await supabase.auth.signOut();
      return { ok: false, errorMessage: claimError.message };
    }

    return {
      ok: true,
      adminEmail: data.user?.email || email.trim(),
    };
  } catch (err) {
    return {
      ok: false,
      errorMessage:
        err instanceof Error
          ? err.message
          : 'Unexpected error while creating admin account.',
    };
  }
}

export async function loginAdminAccount(
  email: string,
  password: string
): Promise<AdminAuthResult> {
  try {
    const trimmedEmail = email.trim();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });

    if (error) {
      return { ok: false, errorMessage: error.message };
    }

    const authenticatedUserId = data.user?.id;
    if (!authenticatedUserId || !data.session) {
      return {
        ok: false,
        errorMessage:
          'Authentication succeeded without an active session. Please ensure your email is confirmed.',
      };
    }

    // Verify authenticated user's ID against the authorized studio_admins table
    let isAuthorizedAdmin = await verifyIsCurrentUserAdmin(authenticatedUserId);

    if (!isAuthorizedAdmin) {
      // If the single admin slot is unclaimed yet, bind this authenticated user atomically
      const slotStatus = await checkAdminSlotStatus();
      if (slotStatus.setupRequired) {
        await supabase.auth.signOut();
        return {
          ok: false,
          errorMessage:
            'Admin tables/functions were not found in Supabase. Please run the Admin Setup SQL first.',
        };
      }

      if (!slotStatus.registered) {
        const { error: claimError } = await supabase.rpc('claim_first_admin');
        if (claimError) {
          await supabase.auth.signOut();
          return {
            ok: false,
            errorMessage:
              claimError.message ||
              'Unable to bind this account to the authorized admin slot.',
          };
        }
        isAuthorizedAdmin = await verifyIsCurrentUserAdmin(authenticatedUserId);
      }
    }

    if (!isAuthorizedAdmin) {
      await supabase.auth.signOut();
      return {
        ok: false,
        errorMessage:
          'Access denied. This account ID does not match the authorized studio admin.',
      };
    }

    return {
      ok: true,
      adminEmail: data.user?.email || trimmedEmail,
    };
  } catch (err) {
    return {
      ok: false,
      errorMessage:
        err instanceof Error
          ? err.message
          : 'Network or authentication error while signing in.',
    };
  }
}

export async function logoutAdminAccount(): Promise<void> {
  try {
    await supabase.auth.signOut();
  } catch {
    memoryStore.clear();
  }
}

export interface FetchAppointmentsResult {
  ok: boolean;
  rows: AppointmentRecord[];
  errorMessage?: string;
}

export async function fetchAllAppointments(): Promise<FetchAppointmentsResult> {
  try {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return { ok: false, rows: [], errorMessage: error.message };
    }

    return { ok: true, rows: (data as AppointmentRecord[]) || [] };
  } catch (err) {
    return {
      ok: false,
      rows: [],
      errorMessage:
        err instanceof Error
          ? err.message
          : 'Unable to fetch appointments from Supabase.',
    };
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: string
): Promise<{ ok: boolean; errorMessage?: string }> {
  try {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id);

    if (error) {
      return { ok: false, errorMessage: error.message };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      errorMessage:
        err instanceof Error ? err.message : 'Unable to update booking status.',
    };
  }
}
