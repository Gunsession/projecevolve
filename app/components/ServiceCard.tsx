import { Link } from "@remix-run/react";
import type { ServiceItem } from "~/lib/strapi";

interface ServiceCardProps {
  service: ServiceItem;
  variant?: "default" | "featured";
}

export function ServiceCard({ service, variant = "default" }: ServiceCardProps) {
  if (variant === "featured") {
    return (
      <div className="group card flex flex-col">
        <div className="mb-4 text-4xl">{service.icon}</div>
        <h3 className="text-xl font-bold text-brand-950 mb-2 font-display">
          {service.title}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed flex-1">{service.excerpt}</p>
        <Link
          to={`/${service.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 transition-colors group-hover:gap-3"
        >
          Learn more
          <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    );
  }

  return (
    <div className="group flex gap-5 rounded-xl p-5 transition-all hover:bg-brand-50">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-xl">
        {service.icon}
      </div>
      <div>
        <h3 className="font-semibold text-brand-950 font-display">{service.title}</h3>
        <p className="mt-1 text-sm text-slate-500 leading-relaxed">{service.excerpt}</p>
        <Link
          to={`/${service.slug}`}
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800"
        >
          Explore
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
