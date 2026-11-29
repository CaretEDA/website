/**
 * Open roles, in the order the Careers section lists them. Each role's page is /careers/<slug>.
 * To add a role, add an entry here; the list, the role page and the apply email all read from it.
 *
 * `sections` are the role's own headed lists ("Key responsibilities", "What you'll do", …). A group may have
 * a title, and an item may start with a short lead (set in the ink colour) followed by the rest of the point.
 */
export type JobItem = string | { lead: string; text: string };
export interface JobGroup { title?: string; items: JobItem[] }
export interface Job {
  slug: string;
  title: string;
  location?: string;
  tags: string[];
  role: string[];
  sections: { heading: string; groups: JobGroup[] }[];
  required: string[];
  preferred: string[];
}

/** Shared by every role page. */
export const ABOUT_COMPANY = [
  'Semiconductors are becoming the foundation of every major technological leap, from AI to energy to autonomy. The chip design community is at a rare inflection point: decades of incremental progress are giving way to AI-native workflows, open ecosystems, and open-source EDA that has matured across simulation, logic synthesis, physical design and verification.',
  "The next step in productivity won't come from isolated tools. It will come from end-to-end, AI-first design systems that learn your flow, protect your IP, scale with your team, and shorten the path from idea to silicon. That belief is why CaretEDA exists.",
  'We are an agentic-first organization, bringing agentic AI to EDA. We are 100% hands-on, and we measure success by how many customers we make successful.',
];

export const JOBS: Job[] = [
  {
    slug: 'staff-software-engineer-eda-product-engineering',
    title: 'Staff Software Engineer, EDA Product Engineering',
    tags: ['EDA tools', 'Agentic engineering', 'PoC to product'],
    role: [
      "We're looking for hands-on engineers who know chip design workflows and can turn a real design bottleneck into a tool that engineers use. You'll own the work from the first experiment through deployment, adoption, and maintenance.",
      "You'll use agentic engineering in two ways. You'll use coding agents to accelerate exploration, implementation, testing, and debugging. Where it makes sense for the product, you'll also build agent-assisted workflows that run tools, interpret results, and help engineers decide what to do next. You'll define where engineers need to review decisions and how to validate the results.",
    ],
    sections: [
      { heading: "What you'll do", groups: [{ items: [
        'Work with chip design engineers to identify bottlenecks in design, verification, or implementation flows and decide which problems are worth solving.',
        'Build focused PoCs, test them on representative designs, and measure whether they save engineering time, improve debug turnaround, or improve quality of results.',
        'Turn successful PoCs into maintainable products with automated tests, regression coverage, diagnostics, reproducible runs, and clear failure recovery.',
        'Integrate tools into existing EDA environments, including commercial or open-source toolchains, batch execution systems, and internal design infrastructure.',
        'Build and evaluate agent-assisted capabilities such as regression triage, report analysis, or guided debug. Use bounded tool access, traceable actions, and human approval for consequential changes.',
        'Own rollout and support. Observe how engineers use the tool, fix what breaks in real workflows, and use that feedback to guide subsequent releases.',
      ] }] },
      { heading: 'What you bring', groups: [{ items: [
        { lead: 'Deep expertise in at least one part of the chip design flow.', text: 'On the front end, this could be RTL design, simulation, verification, formal methods, or regression infrastructure. On the back end, it could be synthesis, place and route, static timing analysis, physical verification, or signoff.' },
        { lead: 'Demonstrated experience building tools used in chip design flows.', text: 'You can explain the design problem, your contribution, how you validated the tool, and what changed after engineers adopted it.' },
        { lead: 'Strong software engineering judgment.', text: "You can move quickly with a script or prototype, then choose the right architecture, interfaces, and tests for a product that other engineers can run and maintain. You're proficient in a language such as Python, C++, or Rust and comfortable working with Linux, Git, and EDA scripting interfaces." },
        { lead: 'Hands-on experience with agentic engineering.', text: "You've used agents on real engineering tasks and can explain how you supplied context, verified their changes, and caught failures. Experience shipping an agent-assisted feature is a plus." },
        { lead: 'End-to-end ownership.', text: "You're comfortable with an ambiguous starting point, can make tradeoffs with incomplete information, and follow through once the tool is in users' hands." },
      ] }] },
    ],
    required: [
      'BTech / MTech / MS in EE, CE, CS or related field. MTech preferred.',
      '10+ years of experience in an EDA software development role.',
      'Solid understanding of the full chip development process.',
      'Excellent communication skills and ability to work with global teams.',
      'Understanding of AI coding tools; hands-on experience required.',
    ],
    preferred: [
      'Experience with AI-assisted EDA tools or automation frameworks.',
    ],
  },
  {
    slug: 'senior-hardware-engineer',
    title: 'Senior Hardware Design & Verification Engineer',
    location: 'Bengaluru, India',
    tags: ['Customer-facing', 'RTL + simulation', 'AI-assisted EDA'],
    role: [
      'CaretEDA is seeking Senior Hardware Design & Verification Engineers in Bengaluru who will work directly with customers adopting our Spec-to-Netlist™ AI-native design platform.',
      'This role blends deep technical understanding (RTL, simulation, chip development) with customer-facing clarity, helping engineering teams integrate, validate, and scale AI-assisted design workflows inside their existing environments.',
      "You will collaborate with global engineering, product, and customer teams to ensure smooth deployments, build reproducible debug scenarios, and help customers get the most out of CaretEDA's multi-agent, AI-driven design flows.",
    ],
    sections: [
      { heading: 'Key responsibilities', groups: [
        { title: 'Customer deployment & technical guidance', items: [
          'Work closely with customer design and DV teams to integrate Spec-to-Netlist™ into their existing flows.',
          'Understand customer architecture specs, RTL conventions, verification environments, and toolchains.',
          'Help customers structure their inputs (specs, constraints, design intent) for optimal AI-assisted generation.',
          'Provide hands-on support during onboarding, pilot projects, and production rollouts.',
        ] },
        { title: 'Simulation & debug expertise', items: [
          'Reproduce customer issues using event-driven/cycle-based simulators and synthesis tools.',
          'Build minimal, shareable testcases to isolate tool behavior or AI-generated RTL issues.',
          'Analyze waveforms, debug corner cases, and validate correctness of tool behavior.',
        ] },
        { title: 'Champion AI-assisted EDA workflows', items: [
          'Use AI-based tools to accelerate RTL review, testbench generation, debug and root-cause analysis, and coverage exploration.',
          'Provide structured feedback to improve AI-assisted flows and automation quality.',
        ] },
        { title: 'Open-source ecosystem fluency', items: [
          'Navigate and understand large public SystemVerilog codebases such as OpenTitan, Ibex, SweRV, etc.',
          'Build clean, shareable debug environments.',
        ] },
        { title: 'Customer collaboration & communication', items: [
          'Work directly with customers to understand their design and verification challenges.',
          'Provide clear, structured guidance and help them adopt AI-assisted workflows.',
          'Communicate technical findings effectively to both engineers and managers.',
        ] },
      ] },
    ],
    required: [
      'BTech / MTech / MS in EE, CE, CS or related field.',
      '5–10 years of experience in RTL design, simulation, or mixed design-DV roles.',
      'Strong SystemVerilog skills (design + testbench familiarity).',
      'Hands-on experience with at least one major commercial simulator.',
      'Solid understanding of the full chip development process.',
      'Excellent communication skills and ability to work with global teams.',
    ],
    preferred: [
      'Experience with RISC-V or open-source silicon projects.',
      'Understanding of GenAI and agentic flows; hands-on experience a big advantage.',
      'Exposure to linting, synthesis, or formal verification.',
      'Experience with AI-assisted EDA tools or automation frameworks.',
      'Ability to create clean, reproducible testcases and debug environments.',
      'Prior customer-facing or cross-functional experience.',
    ],
  },
];

/** One quiet meta line: location (when given) and tags, shown as "Bengaluru, India · Customer-facing · …". */
export const jobMeta = (job: Job): string[] => [job.location, ...job.tags].filter((t): t is string => !!t);

export const jobBySlug = (slug: string | null): Job | undefined => JOBS.find(j => j.slug === slug);

/** mailto: with the role in the subject line. */
export const applyHref = (job: Job): string =>
  'mailto:careers@careteda.com?subject=' + encodeURIComponent('Application - ' + job.title);
