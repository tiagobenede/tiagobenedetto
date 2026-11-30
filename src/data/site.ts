// Edit this file to update the hero, "Now", stack and companies.
export const site = {
  name: "Tiago Benedetto",
  handle: "tiago.benedetto",
  title: "Tiago Benedetto — experiments that scale with compute",
  description:
    "An open logbook of timeboxed experiments in physical AI, GPU compute, and autonomous agents. Built in public from Montevideo.",
  location: "Montevideo, Uruguay",
  shortLocation: "Montevideo, UY",
  intro:
    "Computer engineering student at FIng (UdelaR), co-founder of Adven, and AI/ML engineer at KSI Vision, where I build and own production computer vision systems end to end. This is my open logbook: timeboxed experiments built in public, each chosen because it gets stronger as compute gets cheaper and faster.",
  obsession:
    "Turning plain phone video into navigable 3D worlds, and building autonomous agents that earn enough to pay for their own tokens.",
  social: [
    { label: "X", url: "https://x.com/tiagobenede" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tiago-benedetto/" },
    { label: "GitHub", url: "https://github.com/tiagobenede" },
  ],
};

export const now = {
  experiment: "0x01",
  week: 1,
  focus:
    "Building the baseline pipeline: raw phone video → Gaussian splat on a single rented GPU, measuring minutes-to-splat.",
  next: "Profile the training loop to isolate and attack the first GPU bottleneck.",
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
