/**
 * The words of the four area pages, as the Founder approved them (round 5 mock-ups, DEC-390). Section ids are the
 * offering ids in lib/services.ts; the test checks every offering has its section, in the same order.
 */
export type CardBlock = { title: string; points: string[] };
export type Section = { id: string; lede: string; cards: [CardBlock, CardBlock]; chips?: { label: string; items: string[] } };
export type Band = { id: string; eyebrow: string; title: string; ledes: string[]; steps?: { title: string; text: string }[] };
export type AreaContent = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  visual?: "lifecycle";
  sections: Section[];
  bands?: Band[];
  close: { title: string; text: string };
};

const DEFAULT_CLOSE = { title: "Not sure where to start?", text: "A free, remote 30-minute consultation. We will tell you plainly whether we can help." };

export const AREA_CONTENT: AreaContent[] = [
  {
    slug: "itsm-consultancy",
    title: "ITSM consultancy",
    description: "Independent IT service management advice: health checks, process design to ITIL good practice, platform optimisation and service desk improvement.",
    h1: "Practical IT service management advice, from how it runs today to how it should",
    lede: "Independent ITSM consultancy for UK organisations, on the processes, platform and service desk behind your IT services: what to assess, what to change first, and how to make the change stick. We guide; your team keeps ownership.",
    sections: [
      {
        id: "health-checks",
        lede: "A plain-spoken assessment of how your IT services run today, from the people who run them, with what to change first.",
        cards: [
          { title: "What we look at", points: ["How requests, incidents and changes actually flow, not how the document says they flow", "Where work waits for a reply nobody is chasing", "What an auditor or a new manager would be shown"] },
          { title: "How we help", points: ["A short, structured review: conversations, a look at the data, a walk through the tools", "A written picture in plain words, with the quick wins and the structural fixes separated", "A prioritised list your team can act on without us"] },
        ],
      },
      {
        id: "process-design",
        lede: "The ITSM processes designed to ITIL good practice and to the size of your organisation, written for the people who use them.",
        chips: { label: "The processes", items: ["Incident", "Major incident", "Problem", "Change", "Request fulfilment", "Knowledge", "Service catalogue", "Service transition"] },
        cards: [
          { title: "What we look at", points: ["Who owns each process, who does each step, and where it hands over", "What is recorded, and whether anyone uses it", "Which good practice applies to you, and what is overkill"] },
          { title: "How we help", points: ["Processes redesigned with the people who run them, not handed down", "Roles, hand-offs and records agreed before any tool is touched", "Guidance for your team as the new way of working beds in"] },
        ],
      },
      {
        id: "platform-optimisation",
        lede: "Get more from the service management platform you already have: configuration that matches your processes, fewer unused features, cleaner data.",
        cards: [
          { title: "What we look at", points: ["What is configured, what is unused, and what works against you", "Forms, categories and workflows that have grown by accident", "Reporting nobody reads"] },
          { title: "How we help", points: ["A platform health check with findings in order of value", "Advice on configuration your team can make, with us alongside", "Independent of any vendor: no product is sold here"] },
        ],
      },
      {
        id: "service-desk",
        lede: "A support model that fits your size, first line that resolves what it should, and reporting senior people read and act on.",
        cards: [
          { title: "What we look at", points: ["The support model and its tiers; what first line resolves and what it passes on", "How new and changed services move into operations", "The three numbers that tell the board whether IT is working"] },
          { title: "How we help", points: ["A support model and service levels designed for your organisation", "Service transition guidance so new services land properly", "Performance reporting designed for the people who read it"] },
        ],
      },
    ],
    bands: [
      {
        id: "platforms",
        eyebrow: "Platforms",
        title: "Platforms we have hands-on experience with",
        ledes: ["Jira Service Management, Zendesk and Freshservice. We work with whichever service management platform you already have, and advise independently when you are choosing one."],
      },
    ],
    close: DEFAULT_CLOSE,
  },
  {
    slug: "automation-and-productivity",
    title: "Automation and productivity",
    description: "ITSM-led automation advice: what to automate, in what order, approvals that reach the right person, and less manual administration.",
    h1: "Automation that starts from the process, not the tool",
    lede: "ITSM-led automation: the routine run by your service management platform, approvals that reach the right person on time, and less manual administration for the people who keep IT running. We advise on what to automate, in what order, and how to keep it honest.",
    sections: [
      {
        id: "itsm-automation",
        lede: "Triggers, routing, notifications and escalation inside your service management platform, so the routine runs itself and only the exceptions reach people.",
        cards: [
          { title: "What we look at", points: ["Which repetitive activities are worth automating, and which are not", "Where a process has to be agreed before it can be automated", "What your platform can already do that nobody has switched on"] },
          { title: "How we help", points: ["A prioritised automation plan, by value and by effort", "Guidance for your team as they configure it, with us alongside", "A check that the exceptions still reach a named person"] },
        ],
      },
      {
        id: "workflow-approvals",
        lede: "Requests that find their approver, approvals that do not sit in an inbox, and a record of who agreed what, when.",
        cards: [
          { title: "What we look at", points: ["Approvals that are really just notifications", "Hand-offs between teams that rely on email", "Who is accountable when an approval stalls"] },
          { title: "How we help", points: ["Approval chains designed to be short, timed and recorded", "Workflow design your team can keep changing without us", "Advice on the limits: what should never be automatic"] },
        ],
      },
      {
        id: "manual-admin",
        lede: "The spreadsheet that is out of date the day someone leaves, the chasing emails, the reminders: found, removed or made routine.",
        cards: [
          { title: "What we look at", points: ["Where your team spends its week on admin that adds nothing", "Records kept twice, in two places, by hand", "Chasing: who chases whom, and what happens when nobody does"] },
          { title: "How we help", points: ["Admin mapped and measured, honestly, before anything changes", "The routine moved into your tools, with records kept as a by-product", "A plain account of what your team no longer has to do"] },
        ],
      },
    ],
    close: DEFAULT_CLOSE,
  },
  {
    slug: "it-strategy-and-leadership",
    title: "IT strategy and leadership",
    description: "Operating model and governance advice, fractional IT leadership, and business cases and roadmaps written for the people who approve spending.",
    h1: "Clear direction for IT, and someone to help carry it",
    lede: "Operating model and governance advice, fractional IT leadership while a role is vacant or a change is under way, and business cases and roadmaps written for the people who approve spending.",
    sections: [
      {
        id: "operating-model",
        lede: "Who decides, who delivers and who is accountable, written down and agreed, with the service catalogue and governance that keep it true.",
        cards: [
          { title: "What we look at", points: ["Which services IT provides, to whom, and how they are requested", "Decision rights, escalation and accountability", "Governance that is followed, and governance that is only written"] },
          { title: "How we help", points: ["An operating model designed to ITIL good practice and your size", "A service catalogue your organisation recognises", "Governance kept light enough to survive contact with real work"] },
        ],
      },
      {
        id: "fractional-leadership",
        lede: "Senior IT service management leadership on a part-time or interim basis: direction, decisions and a steady hand, without a full-time hire.",
        cards: [
          { title: "When it fits", points: ["A leadership role is vacant and the work cannot wait", "A change programme needs an experienced owner for a while", "A growing organisation needs direction before it needs a department"] },
          { title: "How we help", points: ["A defined number of days, clear decisions, a written handover", "Advice and guidance to the team you have, so capability stays when we leave", "Independent: no vendor to sell, no team to grow"] },
        ],
      },
      {
        id: "business-cases",
        lede: "The case for change, with benefits, costs and return set out for executive buy-in, and a roadmap that says what happens first and why.",
        cards: [
          { title: "What we look at", points: ["What the improvement is worth, in the organisation's own terms", "The options considered, and the one recommended", "What has to be true for the benefits to arrive"] },
          { title: "How we help", points: ["A business case the executive can approve, not a slide deck to decode", "A prioritised roadmap with timescales and dependencies", "Guidance through the approval, and honesty about the risks"] },
        ],
      },
    ],
    close: DEFAULT_CLOSE,
  },
  {
    slug: "joiners-movers-leavers",
    title: "Joiners, movers, leavers and equipment returns",
    description: "Our specialism: joiner, mover and leaver processes and equipment returns, understood, redesigned and automated, with nothing left behind.",
    h1: "One process from the first day of employment to the return of the last piece of equipment",
    lede: "Our specialism: the joiners, movers and leavers process. Employee lifecycle management creates a surprising amount of work for IT teams, and too often it runs on emails, spreadsheets and people chasing other people. We help businesses understand, redesign and automate it: consistent, accountable, and with nothing left behind.",
    visual: "lifecycle",
    sections: [
      {
        id: "joiners",
        lede: "Accounts, equipment and access coordinated through one structured process. Clear responsibilities, fewer delays and no missed steps.",
        cards: [
          { title: "What good looks like", points: ["One request that starts everything, from the directory record", "Account, equipment and access with owners and timings", "A new starter who finds everything ready, and a record of what was given"] },
          { title: "How we help", points: ["The joiner process mapped from the people who run it today", "Roles, hand-offs and timings redesigned and agreed", "Guidance on automating the routine in your own platform"] },
        ],
      },
      {
        id: "movers",
        lede: "Role, team and access changes coordinated across the business, ensuring permissions are updated and no longer required access is removed.",
        cards: [
          { title: "What good looks like", points: ["The move as one process: what moves, what is removed, who confirms", "Access that is taken away, not left behind", "Equipment reassigned on the record"] },
          { title: "How we help", points: ["The mover process designed with the people who approve and deliver it", "The exceptions named: who decides when a step cannot run", "Advice on the controls an auditor will ask about"] },
        ],
      },
      {
        id: "leavers",
        lede: "Access removal, outstanding responsibilities and equipment recovery properly coordinated, with a clear record of what was done, by whom and when.",
        cards: [
          { title: "What good looks like", points: ["Access gone on the day, from the leave date in the directory", "Escalation that reaches the manager, then the manager's manager", "A record an auditor can read"] },
          { title: "How we help", points: ["The leaver process from the leave date to the last item back", "Owners, timings and escalation agreed before any tool is touched", "Guidance on automating reminders, escalation and the record"] },
        ],
      },
      {
        id: "returns",
        lede: "Equipment tracked, return requests triggered and outstanding assets followed up until everything is accounted for.",
        cards: [
          { title: "What good looks like", points: ["Someone knows who holds what, today", "One way of asking, reminding and escalating, on a schedule", "What came back, what did not, and its value, on the record"] },
          { title: "How we help", points: ["The returns process designed around collections, handovers and in-person returns", "Advice on tracking, evidence and write-offs", "Guidance on automating the chasing in your own platform"] },
        ],
      },
    ],
    bands: [
      {
        id: "why-us",
        eyebrow: "Why this is our specialism",
        title: "Fewer manual hand-offs. Fewer missed tasks. Better visibility. More control.",
        ledes: [
          "These are the processes we know best, and where the gains are easiest to show: a starter ready on day one, a leaver closed out on the day, and the equipment back. Every engagement starts with how it runs in your organisation today.",
        ],
        steps: [
          { title: "Understand", text: "How joiners, movers, leavers and returns are handled today, from the people who handle them: where the time goes, and where the records stop." },
          { title: "Redesign", text: "One accountable process for each, with owners, timings, escalation and records, designed to ITIL good practice and your size." },
          { title: "Automate and hand over", text: "Guidance on running the routine in your own platform, and a handover your team keeps running without us." },
        ],
      },
    ],
    close: {
      title: "Start with the process everyone complains about.",
      text: "Leavers and returns are often the best place to start, because that is where the gaps and the evidence are. A free, remote 30-minute consultation is the place to work it out.",
    },
  },
];

export const areaContent = (slug: string) => AREA_CONTENT.find((a) => a.slug === slug);
