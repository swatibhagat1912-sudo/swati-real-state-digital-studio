import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  X,
  Lock,
  ShieldCheck,
  LogOut,
  RefreshCw,
  Search,
  Mail,
  Phone,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import {
  AppointmentRecord,
  checkAdminSlotStatus,
  claimSingleAdminAccount,
  fetchAllAppointments,
  loginAdminAccount,
  logoutAdminAccount,
  supabase,
  updateAppointmentStatus,
  verifyIsCurrentUserAdmin,
} from '../lib/supabaseClient';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const BOOKING_STATUSES = ['New', 'Contacted', 'Scheduled', 'Completed'];

const ADMIN_SQL_SETUP = `create table if not exists public.studio_admins (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.studio_admins enable row level security;

create policy "Admin can read own record"
  on public.studio_admins for select to authenticated
  using (auth.uid() = id);

create or replace function public.enforce_single_admin()
returns trigger language plpgsql security definer as $$
begin
  if (select count(*) from public.studio_admins) >= 1 then
    raise exception 'Admin slot is already claimed. No additional admin accounts are permitted.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_enforce_single_admin on public.studio_admins;
create trigger trg_enforce_single_admin
  before insert on public.studio_admins
  for each row execute function public.enforce_single_admin();

create or replace function public.is_admin_registered()
returns boolean language sql security definer set search_path = public as $$
  select exists (select 1 from public.studio_admins);
$$;

grant execute on function public.is_admin_registered() to anon, authenticated;

create or replace function public.claim_first_admin()
returns boolean language plpgsql security definer set search_path = public, auth as $$
declare v_uid uuid; v_email text;
begin
  v_uid := auth.uid();
  if v_uid is null then raise exception 'Authentication required.'; end if;
  lock table public.studio_admins in exclusive mode;
  if exists (select 1 from public.studio_admins where id = v_uid) then return true; end if;
  if exists (select 1 from public.studio_admins) then
    raise exception 'Admin slot has already been claimed.';
  end if;
  select email into v_email from auth.users where id = v_uid;
  insert into public.studio_admins (id, email) values (v_uid, coalesce(v_email, ''));
  return true;
end;
$$;

grant execute on function public.claim_first_admin() to authenticated;

alter table public.appointments add column if not exists status text not null default 'New';

drop policy if exists "Admin can view all appointments" on public.appointments;
create policy "Admin can view all appointments"
  on public.appointments for select to authenticated
  using (exists (select 1 from public.studio_admins where id = auth.uid()));

drop policy if exists "Admin can update appointment status" on public.appointments;
create policy "Admin can update appointment status"
  on public.appointments for update to authenticated
  using (exists (select 1 from public.studio_admins where id = auth.uid()))
  with check (exists (select 1 from public.studio_admins where id = auth.uid()));`;

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const [initializing, setInitializing] = useState(true);
  const [adminRegistered, setAdminRegistered] = useState(false);
  const [setupRequired, setSetupRequired] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isAuthenticatedAdmin, setIsAuthenticatedAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');

  // Auth form fields
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  // Bookings dashboard state
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [bookingsError, setBookingsError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    setLoadingBookings(true);
    setBookingsError(null);
    const res = await fetchAllAppointments();
    setLoadingBookings(false);
    if (!res.ok) {
      setBookingsError(res.errorMessage || 'Failed to load appointments.');
      return;
    }
    setAppointments(res.rows);
  }, []);

  const refreshPanelState = useCallback(async () => {
    setInitializing(true);
    setAuthError(null);

    try {
      const slotStatus = await checkAdminSlotStatus();
      setAdminRegistered(slotStatus.registered);
      setSetupRequired(slotStatus.setupRequired);
      if (!slotStatus.registered && !slotStatus.setupRequired) {
        setAuthMode('signup');
      } else {
        setAuthMode('login');
      }

      const { data: sessionData } = await supabase.auth.getSession();
      const sessionUser = sessionData.session?.user;
      if (sessionUser) {
        const isAdmin = await verifyIsCurrentUserAdmin(sessionUser.id);
        if (isAdmin) {
          setIsAuthenticatedAdmin(true);
          setAdminEmail(sessionUser.email || '');
          await loadBookings();
          return;
        }
      }

      setIsAuthenticatedAdmin(false);
      setAdminEmail('');
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to Supabase authentication.'
      );
      setIsAuthenticatedAdmin(false);
      setAdminEmail('');
    } finally {
      setInitializing(false);
    }
  }, [loadBookings]);

  useEffect(() => {
    if (!isOpen) return;
    refreshPanelState();
  }, [isOpen, refreshPanelState]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((row) => {
      const rowStatus = row.status || 'New';
      if (statusFilter !== 'All' && rowStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        row.full_name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        (row.phone || '').toLowerCase().includes(q) ||
        row.service.toLowerCase().includes(q) ||
        row.market.toLowerCase().includes(q) ||
        row.message.toLowerCase().includes(q)
      );
    });
  }, [appointments, searchQuery, statusFilter]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;

    setAuthError(null);
    setAuthNotice(null);

    const emailTrimmed = emailInput.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setAuthError('Please enter a valid email address.');
      return;
    }

    if (!passwordInput) {
      setAuthError('Please enter your password.');
      return;
    }

    if (authMode === 'signup' && !adminRegistered) {
      if (passwordInput.length < 8) {
        setAuthError('Password must be at least 8 characters long.');
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError('Passwords do not match.');
        return;
      }

      setAuthSubmitting(true);
      try {
        const res = await claimSingleAdminAccount(emailTrimmed, passwordInput);
        if (!res.ok) {
          setAuthError(res.errorMessage || 'Could not create admin account.');
          const recheck = await checkAdminSlotStatus();
          setAdminRegistered(recheck.registered);
          setSetupRequired(recheck.setupRequired);
          if (recheck.registered) setAuthMode('login');
          return;
        }

        if (res.needsEmailConfirmation) {
          setAuthNotice(
            `Admin account created for ${res.adminEmail}. Please verify your email from your inbox, then log in below to lock the single admin slot.`
          );
          setAuthMode('login');
          setPasswordInput('');
          setConfirmPasswordInput('');
          return;
        }

        setSetupRequired(false);
        setAdminRegistered(true);
        setIsAuthenticatedAdmin(true);
        setAdminEmail(res.adminEmail || emailTrimmed);
        setPasswordInput('');
        setConfirmPasswordInput('');
        await loadBookings();
      } catch (err) {
        setAuthError(
          err instanceof Error
            ? err.message
            : 'Unexpected error while creating admin account.'
        );
      } finally {
        setAuthSubmitting(false);
      }
      return;
    }

    // Login Mode (connects to supabase.auth.signInWithPassword)
    setAuthSubmitting(true);
    try {
      const loginRes = await loginAdminAccount(emailTrimmed, passwordInput);
      if (!loginRes.ok) {
        setAuthError(loginRes.errorMessage || 'Invalid login credentials.');
        return;
      }

      setSetupRequired(false);
      setAdminRegistered(true);
      setIsAuthenticatedAdmin(true);
      setAdminEmail(loginRes.adminEmail || emailTrimmed);
      setPasswordInput('');
      await loadBookings();
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Authentication error. Please try again.'
      );
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    await logoutAdminAccount();
    setIsAuthenticatedAdmin(false);
    setAdminEmail('');
    setAppointments([]);
    setAuthNotice('Signed out securely.');
  };

  const handleStatusChange = async (id: string, nextStatus: string) => {
    setUpdatingId(id);
    const res = await updateAppointmentStatus(id, nextStatus);
    setUpdatingId(null);
    if (!res.ok) {
      setBookingsError(res.errorMessage || 'Unable to update status.');
      return;
    }
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(ADMIN_SQL_SETUP);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 2500);
    } catch {
      // ignore
    }
  };

  if (!isOpen) return null;

  const newBookingsCount = appointments.filter(
    (r) => (r.status || 'New') === 'New'
  ).length;
  const distinctMarketsCount = new Set(appointments.map((r) => r.market)).size;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Studio Admin Portal"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#050811]/95 backdrop-blur-md"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-10 border-b border-white/10 bg-[#050811]/95 px-5 py-4 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0E162B] text-[#E8CA68]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">
                {STUDIO_CONFIG.brandName} · Admin Portal
              </p>
              <p className="text-xs text-[#94A3B8]">
                {isAuthenticatedAdmin
                  ? `Signed in as ${adminEmail}`
                  : 'Private Booking Management'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticatedAdmin && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/50 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Portal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#CBD5E1] transition-colors hover:border-[#D4AF37]/60 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {initializing ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-sm text-[#94A3B8]">
            <Loader2 className="h-6 w-6 animate-spin text-[#D4AF37]" />
            <p>Checking studio admin status...</p>
          </div>
        ) : !isAuthenticatedAdmin ? (
          <div className="mx-auto max-w-lg">
            <div className="glass-panel-gold rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
                    {adminRegistered
                      ? 'Single Admin Slot Locked'
                      : '1-Slot Admin Setup Available'}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                    {authMode === 'signup' && !adminRegistered
                      ? 'Create Your Studio Admin Account'
                      : 'Admin Login'}
                  </h2>
                </div>
                <Lock className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                {adminRegistered
                  ? 'The single administrator slot has been claimed. New account creation is permanently disabled.'
                  : 'Create your single founder admin account below. Once claimed, nobody else can register an admin account.'}
              </p>

              {/* Show toggle ONLY when the single admin slot is still unclaimed */}
              {!adminRegistered && !setupRequired && (
                <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg border border-white/10 bg-[#050811] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthError(null);
                      setAuthNotice(null);
                    }}
                    className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                      authMode === 'signup'
                        ? 'bg-[#D4AF37] text-[#050811]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    Create Admin (1 Slot)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError(null);
                      setAuthNotice(null);
                    }}
                    className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                      authMode === 'login'
                        ? 'bg-[#D4AF37] text-[#050811]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    Admin Login
                  </button>
                </div>
              )}

              {setupRequired && (
                <div className="mt-5 rounded-xl border border-[#D4AF37]/35 bg-[#050811] p-4">
                  <p className="text-xs font-semibold text-[#E8CA68]">
                    Supabase Admin Setup Required
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                    Run this SQL once in your Supabase SQL Editor to enable the
                    single-admin lock and private bookings access:
                  </p>
                  <button
                    type="button"
                    onClick={handleCopySql}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#D4AF37] px-3 py-1.5 text-xs font-semibold text-[#050811] hover:bg-[#E8CA68]"
                  >
                    {copiedSql ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        SQL Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Admin Setup SQL
                      </>
                    )}
                  </button>
                </div>
              )}

              <form onSubmit={handleAuthSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Admin Email *
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder={STUDIO_CONFIG.contact.email}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Password *
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    autoComplete={
                      authMode === 'signup' ? 'new-password' : 'current-password'
                    }
                    required
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    placeholder={
                      authMode === 'signup' && !adminRegistered
                        ? 'Minimum 8 characters'
                        : 'Enter your password'
                    }
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {authMode === 'signup' && !adminRegistered && (
                  <div>
                    <label
                      htmlFor="admin-confirm-password"
                      className="block text-xs font-medium text-[#CBD5E1]"
                    >
                      Confirm Password *
                    </label>
                    <input
                      id="admin-confirm-password"
                      type="password"
                      required
                      value={confirmPasswordInput}
                      onChange={(e) => setConfirmPasswordInput(e.target.value)}
                      placeholder="Re-enter password"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-white/15 bg-[#050811] px-3.5 py-2 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                )}

                {authError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{authError}</span>
                  </div>
                )}

                {authNotice && (
                  <div className="flex items-start gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-3 text-xs text-[#F8E7B4]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8CA68]" />
                    <span>{authNotice}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-2.5 text-sm font-semibold text-[#050811] transition-colors hover:bg-[#E8CA68] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {authSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {authMode === 'signup' && !adminRegistered
                        ? 'Claiming Admin Slot...'
                        : 'Signing In...'}
                    </>
                  ) : authMode === 'signup' && !adminRegistered ? (
                    'Claim Single Admin Slot'
                  ) : (
                    'Sign In to View Bookings'
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Admin Bookings Dashboard */
          <div className="space-y-6">
            {/* Summary Strip */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="glass-panel rounded-xl p-5">
                <p className="text-xs font-medium text-[#94A3B8]">
                  Total Bookings
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-white">
                  {appointments.length}
                </p>
              </div>
              <div className="glass-panel rounded-xl p-5">
                <p className="text-xs font-medium text-[#94A3B8]">
                  New Enquiries
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#E8CA68]">
                  {newBookingsCount}
                </p>
              </div>
              <div className="glass-panel rounded-xl p-5">
                <p className="text-xs font-medium text-[#94A3B8]">
                  Markets Represented
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-white">
                  {distinctMarketsCount}
                </p>
              </div>
            </div>

            {/* Filter & Refresh Controls */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:max-w-sm">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search client, email, service, or notes..."
                  className="min-h-[42px] w-full rounded-lg border border-white/15 bg-[#090F1E] pr-3.5 pl-10 text-sm text-white placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Filter bookings by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="min-h-[42px] rounded-lg border border-white/15 bg-[#090F1E] px-3.5 py-2 text-xs font-medium text-white focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  {BOOKING_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={loadBookings}
                  disabled={loadingBookings}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#090F1E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#E8CA68] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      loadingBookings ? 'animate-spin' : ''
                    }`}
                  />
                  Refresh
                </button>
              </div>
            </div>

            {bookingsError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-xs text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <span>{bookingsError}</span>
              </div>
            )}

            {/* Bookings List */}
            {loadingBookings ? (
              <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#090F1E] text-sm text-[#94A3B8]">
                <Loader2 className="h-6 w-6 animate-spin text-[#D4AF37]" />
                <p>Loading website bookings...</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#090F1E] p-10 text-center">
                <Calendar className="mx-auto h-7 w-7 text-[#D4AF37]" />
                <p className="mt-3 text-sm font-semibold text-white">
                  {appointments.length === 0
                    ? 'No bookings submitted yet'
                    : 'No bookings match your current filter'}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Website appointment submissions will appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((booking) => {
                  const createdLabel = new Date(
                    booking.created_at
                  ).toLocaleString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <article
                      key={booking.id}
                      className="glass-panel rounded-xl p-5 sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                            <span className="font-semibold text-[#E8CA68]">
                              {booking.service}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{booking.market}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{createdLabel}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                            {booking.full_name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <label
                            htmlFor={`status-${booking.id}`}
                            className="text-xs text-[#94A3B8]"
                          >
                            Status
                          </label>
                          <select
                            id={`status-${booking.id}`}
                            value={booking.status || 'New'}
                            disabled={updatingId === booking.id}
                            onChange={(e) =>
                              handleStatusChange(booking.id, e.target.value)
                            }
                            className="min-h-[36px] rounded-lg border border-[#D4AF37]/35 bg-[#050811] px-3 py-1.5 text-xs font-semibold text-[#E8CA68] focus:border-[#D4AF37] focus:outline-none disabled:opacity-60"
                          >
                            {BOOKING_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                        <div className="space-y-1.5 text-xs text-[#CBD5E1] lg:col-span-4">
                          <p className="flex items-center gap-2">
                            <Mail
                              className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                              aria-hidden="true"
                            />
                            <a
                              href={`mailto:${booking.email}`}
                              className="break-all hover:text-[#E8CA68]"
                            >
                              {booking.email}
                            </a>
                          </p>
                          {booking.phone && (
                            <p className="flex items-center gap-2">
                              <Phone
                                className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                                aria-hidden="true"
                              />
                              <span>{booking.phone}</span>
                            </p>
                          )}
                          <p className="flex items-center gap-2 tabular-nums">
                            <Calendar
                              className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                              aria-hidden="true"
                            />
                            <span>
                              {booking.preferred_date || 'Flexible Date'} ·{' '}
                              {booking.preferred_time}
                            </span>
                          </p>
                        </div>

                        <div className="rounded-lg border border-white/10 bg-[#050811]/70 p-3.5 text-xs leading-relaxed text-[#CBD5E1] lg:col-span-8">
                          <p className="whitespace-pre-line">{booking.message}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
