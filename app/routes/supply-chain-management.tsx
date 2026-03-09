import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { ServicePage } from "~/components/ServicePage";
import { getServices, getServiceBySlug } from "~/lib/strapi";

export const meta: MetaFunction = () => [
  { title: "Supply Chain Management — ProjecEvolve" },
  { name: "description", content: "Build resilient, efficient supply chains with ProjecEvolve's supply chain management consulting." },
];

export async function loader(_: LoaderFunctionArgs) {
  const [service, allServices] = await Promise.all([
    getServiceBySlug("supply-chain-management"),
    getServices(),
  ]);
  if (!service) throw new Response("Not Found", { status: 404 });
  const related = allServices.filter((s) => s.slug !== "supply-chain-management");
  return json({ service, related });
}

const HIGHLIGHTS = [
  "End-to-end supply chain design",
  "Procurement strategy & cost reduction",
  "Supplier selection & qualification",
  "Inventory optimisation & demand planning",
  "Logistics network design",
  "Supply chain risk assessment",
  "Sustainability & ESG integration",
  "ERP & technology advisory",
];

const PROCESS = [
  { title: "Current State Mapping", body: "We map your entire supply chain from raw material to end customer, identifying cost drivers, bottlenecks, and vulnerability points." },
  { title: "Opportunity Identification", body: "Using quantitative analysis and industry benchmarks, we identify savings opportunities, service improvements, and risk reduction levers." },
  { title: "Strategy & Roadmap", body: "We develop a prioritised transformation roadmap with clear initiatives, business cases, timelines, and ownership across your organisation." },
  { title: "Implementation Support", body: "Our consultants support execution — whether that's running supplier negotiations, system implementations, or change management programmes." },
];

export default function SupplyChainPage() {
  const { service, related } = useLoaderData<typeof loader>();
  return <ServicePage service={service} relatedServices={related} highlights={HIGHLIGHTS} processSteps={PROCESS} />;
}
