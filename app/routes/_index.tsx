import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, Link } from "@remix-run/react";
import { PageLayout } from "~/components/PageLayout";
import { ServiceCard } from "~/components/ServiceCard";
import { TestimonialCard } from "~/components/TestimonialCard";
import { getServices, getTestimonials } from "~/lib/strapi";

export const meta: MetaFunction = () => [
  { title: "ProjecEvolve — Consulting & Outsourcing Services" },
  { name: "description", content: "ProjecEvolve helps organisations evolve through expert consulting in outsourcing, business development, project management, and supply chain." },
];

export async function loader(_: LoaderFunctionArgs) {
  const [services, testimonials] = await Promise.all([getServices(), getTestimonials()]);
  return json({ services, testimonials });
}

const STATS = [
  { value: "200+", label: "Clients Served" },
  { value: "15+", label: "Countries" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "20yr", label: "Combined Experience" },
];

export default function HomePage() {
  const { services, testimonials } = useLoaderData<typeof loader>();

  return (
    <PageLayout>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-950 px-6 pb-32 pt-24 text-white">
        {/* Grid BG */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Soft glow orbs */}
        <div className="pointer-events-none absolute -top-20 left-1/4 h-[500px] w-[500px] rounded-full bg-brand-600 opacity-20 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-400 opacity-10 blur-[100px]" />

        <div className="container-lg relative text-center">
          <span className="inline-block rounded-full bg-brand-800 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-200">
            Consulting & Outsourcing
          </span>
          <h1 className="font-display mt-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl animate-slide-up">
            Transform the Way
            <br />
            <span className="bg-gradient-to-r from-blue-300 to-brand-200 bg-clip-text text-transparent">
              Your Business Evolves
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-slate-300 animate-fade-in" style={{ animationDelay: "150ms" }}>
            ProjecEvolve partners with forward-thinking organisations to deliver strategic consulting, smart outsourcing, and flawless execution across the globe.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-in" style={{ animationDelay: "250ms" }}>
            <Link to="/contact" className="btn-white">
              Start a Conversation
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/#services" className="btn-outline border-brand-600 text-brand-200 hover:bg-brand-800 hover:text-white">
              Our Services
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div className="container-lg relative mt-20">
          <div className="grid grid-cols-2 gap-px rounded-2xl bg-brand-800 overflow-hidden md:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="bg-brand-900 px-8 py-6 text-center">
                <p className="font-display text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-xs text-slate-400 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ──────────────────────────────────────────────── */}
      <section id="services" className="section bg-white">
        <div className="container-lg">
          <div className="text-center">
            <span className="section-label">What We Do</span>
            <h2 className="font-display mt-4 text-4xl font-bold text-brand-950">
              Services Built for Impact
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500 leading-relaxed">
              From strategy through execution, we bring the expertise your organisation needs to move faster, leaner, and smarter.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ────────────────────────────────────────────────── */}
      <section className="section bg-slate-50">
        <div className="container-lg">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="section-label">Why ProjecEvolve</span>
              <h2 className="font-display mt-4 text-4xl font-bold text-brand-950 leading-tight">
                Results-driven consulting without the big-firm overhead
              </h2>
              <p className="mt-6 text-slate-500 leading-relaxed">
                We combine senior expertise with boutique agility. Every engagement gets a dedicated team that is deeply invested in your success — not rotating juniors on an hourly clock.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Senior consultants on every engagement",
                  "Transparent, fixed-scope delivery",
                  "Industry-specific knowledge across 10+ sectors",
                  "Measurable outcomes tied to your KPIs",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100">
                      <svg className="h-3 w-3 text-brand-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-slate-700 text-sm">{point}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about-us" className="btn-primary mt-10">
                Meet the Team
              </Link>
            </div>
            {/* Visual card stack */}
            <div className="relative hidden lg:block">
              <div className="absolute -top-4 -left-4 h-72 w-72 rounded-2xl bg-brand-100" />
              <div className="relative rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
                <div className="space-y-5">
                  {[
                    { icon: "🎯", text: "Strategic alignment workshops" },
                    { icon: "📊", text: "KPI dashboards & reporting" },
                    { icon: "🤝", text: "Vendor & partner management" },
                    { icon: "🔄", text: "Continuous improvement loops" },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-4 rounded-xl bg-slate-50 px-4 py-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-sm font-medium text-slate-700">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-lg">
          <div className="text-center">
            <span className="section-label">Client Stories</span>
            <h2 className="font-display mt-4 text-4xl font-bold text-brand-950">
              Trusted by Leaders Worldwide
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="section bg-brand-700">
        <div className="container-lg text-center">
          <h2 className="font-display text-4xl font-bold text-white">
            Ready to evolve your business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-200 leading-relaxed">
            Book a free 30-minute discovery call with one of our senior consultants. No commitment, no hard sell.
          </p>
          <Link to="/contact" className="btn-white mt-8">
            Book a Free Call
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
