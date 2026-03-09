import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";

interface PageLayoutProps {
  children: React.ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export function PageHero({ label, title, subtitle, dark = true }: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden py-24 px-6 ${
        dark ? "bg-brand-950 text-white" : "bg-slate-50 text-brand-950"
      }`}
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-600 opacity-20 blur-3xl" />

      <div className="container-lg relative text-center">
        {label && (
          <span
            className={`section-label mb-6 inline-block ${
              dark
                ? "bg-brand-800 text-brand-200"
                : "bg-brand-100 text-brand-700"
            }`}
          >
            {label}
          </span>
        )}
        <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl animate-slide-up">
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mx-auto mt-6 max-w-2xl text-lg leading-relaxed animate-fade-in ${
              dark ? "text-slate-300" : "text-slate-500"
            }`}
            style={{ animationDelay: "100ms" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
