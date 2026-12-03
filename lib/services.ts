/**
 * The services, in one list (DEC-390): it drives the Services menu (desktop and phone), the Services hub, the footer,
 * each area page's "On this page" links and section ids, and the sitemap. Each offering is a section of its area page,
 * so its address is the area page plus the section id; ids are fixed here, so links survive rewording.
 */
export type Offering = { id: string; name: string; summary: string };
/** headline: the area's one line on the Services hub. */
export type Area = { slug: string; name: string; headline: string; offerings: Offering[] };

export const AREAS: Area[] = [
  {
    slug: "itsm-consultancy",
    name: "ITSM consultancy",
    headline: "Practical advice on processes, platform and service desk",
    offerings: [
      { id: "health-checks", name: "Health checks and assessments", summary: "How your IT services run today, and what to change first" },
      { id: "process-design", name: "Process design and improvement", summary: "Incident, problem, change, request, knowledge, catalogue, transition" },
      { id: "platform-optimisation", name: "Platform optimisation", summary: "More from the service management platform you already have" },
      { id: "service-desk", name: "Service desk and operations improvement", summary: "A support model that fits, and reporting people use" },
    ],
  },
  {
    slug: "automation-and-productivity",
    name: "Automation and productivity",
    headline: "Automation that starts from the process, not the tool",
    offerings: [
      { id: "itsm-automation", name: "ITSM automation", summary: "The routine run by your platform; only the exceptions to people" },
      { id: "workflow-approvals", name: "Workflow and approval automation", summary: "Approvals that reach the right person, on time, on the record" },
      { id: "manual-admin", name: "Reducing manual administration", summary: "The spreadsheets, chasing and reminders, found and removed" },
    ],
  },
  {
    slug: "it-strategy-and-leadership",
    name: "IT strategy and leadership",
    headline: "Clear direction for IT, and someone to help carry it",
    offerings: [
      { id: "operating-model", name: "Operating model and governance", summary: "Who decides, who delivers, who is accountable" },
      { id: "fractional-leadership", name: "Fractional IT leadership", summary: "Senior service management leadership, part-time or interim" },
      { id: "business-cases", name: "Business cases and roadmaps", summary: "The case for change, written for executive buy-in" },
    ],
  },
  {
    slug: "joiners-movers-leavers",
    name: "Joiners, movers, leavers and returns",
    headline: "Joiners, movers, leavers and equipment returns",
    offerings: [
      { id: "joiners", name: "Joiners: ready from day one", summary: "Accounts, equipment and access through one structured process" },
      { id: "movers", name: "Movers: every change accounted for", summary: "Role, team and access changes coordinated and recorded" },
      { id: "leavers", name: "Leavers: securely closed out", summary: "Access removal and recovery, with a clear record" },
      { id: "returns", name: "Equipment returns: nothing left behind", summary: "Tracked, requested and followed up until accounted for" },
    ],
  },
];

/** The address of an area page. */
export const areaHref = (area: Area) => `/services/${area.slug}/`;
/** The address of an offering: its section on the area page. */
export const offeringHref = (area: Area, offering: Offering) => `${areaHref(area)}#${offering.id}`;
/** An area by its slug. */
export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);
