// Edit this file to update the hero, "Now", stack and companies.
export const site = {
  name: "Tiago Benedetto",
  handle: "tiago.benedetto",
  title: "Tiago Benedetto — experiments that scale with compute, in public",
  description:
    "An open logbook of timeboxed experiments in physical AI, GPU compute, and autonomous agents. Built in public from Montevideo.",
  location: "Montevideo, Uruguay",
  shortLocation: "Montevideo, UY",
  intro:
    "I build production computer vision at KSI Vision (rewrote core services in Rust, cutting cloud spend 50%+) and co-founded Adven, an AI real estate CRM with paying customers in LATAM. This is my open logbook: timeboxed experiments built in public, each chosen because it scales with compute.",
  obsession:
    "Two bets riding the same compute curve: turning plain phone video into 3D worlds, and agents that earn enough to pay for their own tokens.",
  obsessionTools: [
    "PyTorch",
    "Rust",
    "Kafka",
    "Qdrant",
    "gsplat",
    "Claude Code",
  ],
  social: [
    { label: "X", url: "https://x.com/tiagobenede" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tiago-benedetto/" },
    { label: "GitHub", url: "https://github.com/tiagobenede" },
  ],
};

export const now = {
  experiments: ["0x01", "0x02"],
  week: 1,
  focus:
    "0x01: first timed baseline on EC2 g5.2xlarge (A10G). 0x02 (Adda): production server verified (5/5 smoke tests) — Remote HTTP MCP (12 tools), autonomous worker, WhatsApp + MercadoPago US$10 pass.",
  next: "Record 2 phone clips for 0x01; deploy Adda to AWS Lightsail (mcp.holaadda.com) + wire Meta WhatsApp & MercadoPago keys for first beta users.",
  updated: "2026-11-30",
};

export const stack: {
  group: string;
  items: { name: string; note: string }[];
}[] = [
  {
    group: "ml & vision",
    items: [
      { name: "PyTorch", note: "training & evaluation" },
      { name: "ViT / DINO / TransReID", note: "person re-identification" },
      { name: "ONNX", note: "production inference export" },
    ],
  },
  {
    group: "backend & data",
    items: [
      { name: "Python / FastAPI", note: "APIs & ML services" },
      { name: "Rust", note: "hot paths; rewrote services to cut cloud cost 50%+" },
      { name: "Kafka", note: "inter-service event streaming" },
      { name: "PostgreSQL / Qdrant", note: "relational & vector retrieval" },
    ],
  },
  {
    group: "infra",
    items: [
      { name: "Docker / Kubernetes", note: "Rancher on DigitalOcean" },
      { name: "GitHub Actions", note: "CI/CD pipelines" },
      { name: "Cloud GPUs", note: "rented on-demand per hour" },
    ],
  },
  {
    group: "this site",
    items: [
      { name: "Astro + Vercel", note: "static build, deployed on push" },
    ],
  },
];

export const companies = [
  {
    name: "Adven",
    status: "live" as const,
    url: "https://adven.uy",
    note: "AI-powered real estate CRM for LATAM agencies, live with paying customers. Co-founder; I own the AI and full-stack engineering.",
  },
  {
    name: "Xplora Virtual",
    status: "paused" as const,
    note: "3D virtual tours business — where my obsession with spatial capture started.",
  },
];
