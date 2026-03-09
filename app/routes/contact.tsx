import type { MetaFunction, ActionFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useActionData, Form } from "@remix-run/react";
import { PageLayout, PageHero } from "~/components/PageLayout";

export const meta: MetaFunction = () => [
  { title: "Contact — ProjecEvolve" },
  { name: "description", content: "Get in touch with ProjecEvolve. Book a free discovery call or send us a message." },
];

interface ActionData {
  success?: boolean;
  errors?: Record<string, string>;
}

export async function action({ request }: ActionFunctionArgs) {
  const form = await request.formData();
  const name = form.get("name")?.toString().trim() ?? "";
  const email = form.get("email")?.toString().trim() ?? "";
  const company = form.get("company")?.toString().trim() ?? "";
  const service = form.get("service")?.toString().trim() ?? "";
  const message = form.get("message")?.toString().trim() ?? "";

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "A valid email is required";
  if (!message) errors.message = "Please tell us about your project";

  if (Object.keys(errors).length) return json<ActionData>({ errors }, { status: 400 });

  // TODO: send to CRM / email service (e.g., Resend, Postmark, etc.)
  console.log("New enquiry:", { name, email, company, service, message });

  return json<ActionData>({ success: true });
}

const CONTACT_INFO = [
  { icon: "✉️", label: "Email", value: "hello@projecevolve.com", href: "mailto:hello@projecevolve.com" },
  { icon: "📞", label: "Phone", value: "+1 (555) 000-0000", href: "tel:+15550000000" },
  { icon: "📍", label: "Address", value: "123 Business District, Suite 400, London, UK", href: null },
];

export default function ContactPage() {
  const actionData = useActionData<typeof action>();

  return (
    <PageLayout>
      <PageHero
        label="Contact"
        title="Let's Start a Conversation"
        subtitle="Tell us about your challenge and we'll connect you with the right consultant within 24 hours."
      />

      <section className="section bg-white">
        <div className="container-lg grid gap-16 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-brand-950">Get in touch</h2>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                We respond to all enquiries within one business day.
              </p>
            </div>
            {CONTACT_INFO.map((info) => (
              <div key={info.label} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xl">
                  {info.icon}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="mt-1 text-sm font-medium text-brand-700 hover:text-brand-800">
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-slate-700">{info.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Free call CTA */}
            <div className="rounded-2xl bg-brand-950 p-6 text-white">
              <p className="font-display font-bold">Free Discovery Call</p>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Book a complimentary 30-minute call with a senior consultant. No hard sell, just real insight.
              </p>
              <a
                href="mailto:hello@projecevolve.com?subject=Discovery Call Request"
                className="btn-white mt-4 text-xs"
              >
                Book Now
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {actionData?.success ? (
              <div className="rounded-2xl bg-green-50 border border-green-200 p-10 text-center">
                <span className="text-5xl">✅</span>
                <h3 className="font-display mt-4 text-xl font-bold text-green-800">Message sent!</h3>
                <p className="mt-2 text-sm text-green-700">
                  Thanks for reaching out. We'll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <Form method="post" className="card space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Jane Smith"
                      className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                    {actionData?.errors?.name && (
                      <p className="mt-1 text-xs text-red-600">{actionData.errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                    {actionData?.errors?.email && (
                      <p className="mt-1 text-xs text-red-600">{actionData.errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Acme Ltd"
                      className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700">Service of Interest</label>
                    <select
                      id="service"
                      name="service"
                      className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    >
                      <option value="">Select a service…</option>
                      <option value="outsourcing">Outsourcing</option>
                      <option value="business-development">Business Development & Marketing</option>
                      <option value="project-management">Project Management</option>
                      <option value="supply-chain">Supply Chain Management</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                    Tell us about your project <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Describe your challenge or what you're hoping to achieve…"
                    className="mt-1.5 block w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 resize-none"
                  />
                  {actionData?.errors?.message && (
                    <p className="mt-1 text-xs text-red-600">{actionData.errors.message}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </Form>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
