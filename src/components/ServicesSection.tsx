import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const handleInquire = (service: ServiceItem) => {
    onSelectService(service.title);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      className="border-b border-white/[0.07] bg-[#050811] py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Architectural Illuminated Home Visual Filling Side Space */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#E8CA68]">
              02. Services &amp; Capabilities
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[2.35rem]">
              High-Converting Websites Paired With Intelligent Automation.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
              Every engagement combines luxury architectural design with
              practical automation so your digital presence works around the
              clock.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#0E162B]">
              <img
                src="/src/assets/images/demo_real_estate_1797506114995.jpg"
                alt="Illuminated modern architectural home exterior representing luxury digital experiences"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050811]/95 via-[#050811]/45 to-transparent p-3.5">
                <p className="text-xs font-medium text-[#E8CA68]">
                  Architectural Web Design &amp; Smart Systems
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES_LIST.map((service) => {
            const spanClass = service.featured
              ? 'lg:col-span-6'
              : 'lg:col-span-4';

            return (
              <article
                key={service.id}
                className={`${spanClass} group glass-panel flex flex-col justify-between rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#94A3B8]">
                    <span className="font-medium tabular-nums text-[#E8CA68]">
                      {service.index}
                    </span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-white transition-colors group-hover:text-[#E8CA68]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                    {service.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-xs text-[#94A3B8]">{service.deliverable}</p>
                  <button
                    type="button"
                    onClick={() => handleInquire(service)}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8CA68] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    Inquire About This Service
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
