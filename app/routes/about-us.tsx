import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData, Link } from "@remix-run/react";
import { PageLayout, PageHero } from "~/components/PageLayout";
import { getTeam } from "~/lib/strapi";

export const meta: MetaFunction = () => [
  { title: "About Us — ProjecEvolve" },
  { name: "description", content: "Meet the ProjecEvolve team — a group of senior consultants dedicated to delivering real results for our clients." },
];

export async function loader(_: LoaderFunctionArgs) {
  const team = await getTeam();
  return json({ team });
}

const VALUES = [
  { icon: "🎯", title: "Outcomes Over Activity", body: "We measure success by the results we deliver, not by the hours we bill." },
  { icon: "🔍", title: "Radical Transparency", body: "Clear communication, honest assessments, and no hidden agendas — ever." },
  { icon: "🤝", title: "True Partnership", body: "We embed with your teams and treat your challenges as our own." },
  { icon: "🔬", title: "Rigorous Analysis", body: "Every recommendation is grounded in data and industry best practice." },
];

export default function AboutPage() {
  const { team } = useLoaderData<typeof loader>();

  return (
    <PageLayout>
      <PageHero
        label="About Us"
        title="The Minds Behind ProjecEvolve"
        subtitle="A boutique consulting firm built on senior talent, honest advice, and a relentless focus on results."
      />

      {/* Mission */}
      <section className="section bg-white">
        <div className="container-lg grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="section-label">Our Mission</span>
            <h2 className="font-display mt-4 text-3xl font-bold text-brand-950 leading-snug">
              Helping organisations evolve into their best possible version
            </h2>
            <p className="mt-6 text-slate-500 leading-relaxed">
              Founded on the belief that great consulting should be accessible without sacrificing quality, ProjecEvolve was built to bridge the gap between large consultancies' depth and the agility that modern organisations demand.
            </p>
            <p className="mt-4 text-slate-500 leading-relaxed">
              We work across industries — from FMCG and financial services to technology and manufacturing — bringing cross-sector insight that drives innovation and competitive advantage.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-2xl bg-slate-50 p-6">
                <span className="text-3xl">{v.icon}</span>
                <h3 className="mt-3 font-display font-bold text-brand-950">{v.title}</h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-slate-50">
        <div className="container-lg">
          <div className="text-center">
            <span className="section-label">Our People</span>
            <h2 className="font-display mt-4 text-3xl font-bold text-brand-950">Meet the Team</h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-500">
              Senior practitioners, not account managers. Everyone on your project has been in the trenches.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.id} className="card text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand-700 font-display text-2xl font-bold">
                  {member.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <h3 className="font-display font-bold text-brand-950">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand-600">{member.title}</p>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-brand-950">
        <div className="container-lg text-center">
          <h2 className="font-display text-3xl font-bold text-white">Want to work with us?</h2>
          <p className="mx-auto mt-4 max-w-lg text-slate-300">
            We're always open to conversations about challenging projects.
          </p>
          <Link to="/contact" className="btn-white mt-8">
            Get in Touch
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
