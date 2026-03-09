import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { ServicePage } from "~/components/ServicePage";
import { getServices, getServiceBySlug } from "~/lib/strapi";

export const meta: MetaFunction = () => [
  { title: "Project Management — ProjecEvolve" },
  { name: "description", content: "Expert project management consultants ensuring your complex initiatives are delivered on time, on budget, and to spec." },
];

export async function loader(_: LoaderFunctionArgs) {
  const [service, allServices] = await Promise.all([
    getServiceBySlug("project-management"),
    getServices(),
  ]);
  if (!service) throw new Response("Not Found", { status: 404 });
  const related = allServices.filter((s) => s.slug !== "project-management");
  return json({ service, related });
}

const HIGHLIGHTS = [
  "Programme & project governance",
  "Agile, PRINCE2 & PMI delivery",
  "Risk identification & mitigation",
  "Stakeholder management",
  "Project recovery & rescue",
  "PMO setup & process design",
  "Resource planning & scheduling",
  "Budget tracking & reporting",
];

const PROCESS = [
  { title: "Initiation & Scoping", body: "We work with your stakeholders to define clear objectives, scope boundaries, success criteria, and governance structures from day one." },
  { title: "Planning", body: "Detailed project plans, resource models, risk registers, and communication plans — built to the appropriate methodology (Agile, PRINCE2, or hybrid)." },
  { title: "Execution & Control", body: "Our PMs embed with your teams to drive delivery, track progress against baseline, manage issues, and keep stakeholders informed." },
  { title: "Closure & Handover", body: "We ensure formal project closure, lessons-learned capture, and smooth handover to BAU operations so the benefits are sustained." },
];

export default function ProjectManagementPage() {
  const { service, related } = useLoaderData<typeof loader>();
  return <ServicePage service={service} relatedServices={related} highlights={HIGHLIGHTS} processSteps={PROCESS} />;
}
