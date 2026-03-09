import { Link } from "@remix-run/react";

const SERVICES_LINKS = [
  { label: "Outsourcing", href: "/outsourcing" },
  { label: "Business Development", href: "/business-development" },
  { label: "Project Management", href: "/project-management" },
  { label: "Supply Chain Management", href: "/supply-chain-management" },
];

export function Footer() {
  return (
    <footer className="bg-brand-950 text-slate-300">
      <div className="container-lg section">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white font-bold text-sm">
                PE
              </span>
              <span className="font-display text-lg font-bold text-white">ProjecEvolve</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-xs">
              Consulting & Outsourcing Services — helping organisations evolve, grow, and outperform through expert guidance.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-800 text-slate-300 hover:bg-brand-700 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="mailto:hello@projecevolve.com" className="hover:text-white transition-colors">
                  hello@projecevolve.com
                </a>
              </li>
              <li>
                <a href="tel:+155500000000" className="hover:text-white transition-colors">
                  +1 (555) 000-0000
                </a>
              </li>
              <li className="leading-relaxed">123 Business District,<br />Suite 400, London, UK</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-brand-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ProjecEvolve. All rights reserved.</p>
          <nav className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
