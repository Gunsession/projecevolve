/**
 * Shared Service Page component
 * Used by each service route file
 */
import { Link } from "@remix-run/react";
import { PageLayout, PageHero } from "~/components/PageLayout";
import type { ServiceItem } from "~/lib/strapi";

interface ServicePageProps {
  service: ServiceItem;
  relatedServices: ServiceItem[];
  highlights?: string[];
  processSteps?: { title: string; body: string }[];
}

export function ServicePage({ service, relatedServices, highlights = [], processSteps = [] }: ServicePageProps) {
  return (
    <PageLayout>
      <PageHero
        label="Consulting Services"
        title={service.title}
        subtitle={service.excerpt}
      />

      {/* Main Content */}
      <section className="section bg-white">
        <div className="container-lg grid gap-16 lg:grid-cols-3">

          {/* Body Content */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <span className="text-5xl">{service.icon}</span>
              <p className="mt-6 text-slate-600 leading-relaxed text-lg">
                {service.body}
              </p>
            </div>

            {/* Process Steps */}
            {processSteps.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-950">How We Work</h2>
                <ol className="mt-6 space-y-6">
                  {processSteps.map((step, i) => (
                    <li key={step.title} className="flex gap-5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white text-sm font-bold font-display">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-brand-950">{step.title}</h3>
                        <p className="mt-1 text-sm text-slate-500 leading-relaxed">{step.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Highlights */}
            {highlights.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-950">Key Deliverables</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-slate-700">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* CTA */}
            <div className="rounded-2xl bg-brand-950 p-6 text-white">
              <h3 className="font-display font-bold text-lg">Ready to get started?</h3>
              <p className="mt-2 text-sm text-slate-300">
                Book a free consultation to discuss how we can help your organisation.
              </p>
              <Link to="/contact" className="btn-white mt-4 w-full justify-center text-sm">
                Book a Free Call
              </Link>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="rounded-2xl bg-slate-50 p-6">
                <h3 className="font-display font-bold text-brand-950">Other Services</h3>
                <ul className="mt-4 space-y-3">
                  {relatedServices.map((s) => (
                    <li key={s.id}>
                      <Link
                        to={`/${s.slug}`}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-white hover:text-brand-700 transition-colors"
                      >
                        <span>{s.icon}</span>
                        <span>{s.title}</span>
                        <svg className="ml-auto h-3.5 w-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section bg-brand-700">
        <div className="container-lg text-center">
          <h2 className="font-display text-3xl font-bold text-white">
            Talk to an expert today
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-brand-200">
            No long sales cycles. Book a direct call with a senior consultant who understands your challenge.
          </p>
          <Link to="/contact" className="btn-white mt-8">
            Get in Touch
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
