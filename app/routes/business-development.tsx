import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { ServicePage } from "~/components/ServicePage";
import { getServices, getServiceBySlug } from "~/lib/strapi";

export const meta: MetaFunction = () => [
  { title: "Business Development & Strategic Marketing — ProjecEvolve" },
  { name: "description", content: "Accelerate growth with data-driven business development and strategic marketing from ProjecEvolve." },
];

export async function loader(_: LoaderFunctionArgs) {
  const [service, allServices] = await Promise.all([
    getServiceBySlug("business-development"),
    getServices(),
  ]);
  if (!service) throw new Response("Not Found", { status: 404 });
  const related = allServices.filter((s) => s.slug !== "business-development");
  return json({ service, related });
}

const HIGHLIGHTS = [
  "Market entry & feasibility studies",
  "Go-to-market strategy & execution",
  "Brand positioning & messaging",
  "Sales enablement & pipeline development",
  "Channel & partnership strategy",
  "Digital marketing strategy",
  "Competitive landscape analysis",
  "Pricing strategy & revenue modelling",
];

const PROCESS = [
  { title: "Market Intelligence", body: "We conduct deep research into your target market — customer segments, competitive dynamics, macro trends — to build a clear strategic picture." },
  { title: "Strategy Development", body: "We co-create a bespoke growth strategy that integrates business development and marketing activities into a coherent, executable roadmap." },
  { title: "Execution Planning", body: "From channel selection to campaign planning and KPI setting, we build the operational framework your team needs to deliver." },
  { title: "Review & Iterate", body: "We embed regular review cycles to monitor performance, learn from market feedback, and refine the strategy to maximise ROI." },
];

export default function BusinessDevelopmentPage() {
  const { service, related } = useLoaderData<typeof loader>();
  return <ServicePage service={service} relatedServices={related} highlights={HIGHLIGHTS} processSteps={PROCESS} />;
}
