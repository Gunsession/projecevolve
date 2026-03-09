import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { ServicePage } from "~/components/ServicePage";
import { getServices, getServiceBySlug } from "~/lib/strapi";

export const meta: MetaFunction = () => [
  { title: "Outsourcing Services — ProjecEvolve" },
  { name: "description", content: "Reduce costs and increase operational efficiency through ProjecEvolve's expert outsourcing solutions." },
];

export async function loader(_: LoaderFunctionArgs) {
  const [service, allServices] = await Promise.all([
    getServiceBySlug("outsourcing"),
    getServices(),
  ]);
  if (!service) throw new Response("Not Found", { status: 404 });
  const related = allServices.filter((s) => s.slug !== "outsourcing");
  return json({ service, related });
}

const HIGHLIGHTS = [
  "Finance & accounting outsourcing",
  "HR and payroll management",
  "IT helpdesk & infrastructure",
  "Customer service operations",
  "Back-office processing",
  "Data entry & document management",
  "Compliance & regulatory support",
  "Vendor management",
];

const PROCESS = [
  { title: "Discovery & Assessment", body: "We audit your current operations to identify which functions are best suited for outsourcing and model the potential cost and quality impact." },
  { title: "Provider Selection", body: "We leverage our global network to identify, shortlist, and evaluate providers against your specific requirements and quality standards." },
  { title: "Transition Management", body: "Our team manages the entire transition — knowledge transfer, SLA setup, governance frameworks, and contingency planning." },
  { title: "Performance Optimisation", body: "Once live, we monitor KPIs, manage the vendor relationship, and continuously seek improvements to deliver increasing value." },
];

export default function OutsourcingPage() {
  const { service, related } = useLoaderData<typeof loader>();
  return <ServicePage service={service} relatedServices={related} highlights={HIGHLIGHTS} processSteps={PROCESS} />;
}
