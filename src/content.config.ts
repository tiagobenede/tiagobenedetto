import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const experiments = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/experiments" }),
  schema: z.object({
    id: z.string(),                 // "0x01"
    title: z.string(),
    tagline: z.string(),
    status: z.enum(["planned", "running", "shipped", "killed"]),
    tags: z.array(z.string()),
    hypothesis: z.string(),
    computeHook: z.string(),
    metric: z.string(),
    killCriteria: z.string(),
    timebox: z.string(),
    started: z.coerce.date().optional(),
    ended: z.coerce.date().optional(),
    url: z.string().url().optional(),
    lesson: z.string().optional(),  // shown in the graveyard when killed
  }),
});

const log = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/log" }),
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    experiment: z.string().optional(), // "0x01"
    url: z.string().optional(),
  }),
});

const writeups = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writeups" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    experiment: z.string().optional(),
  }),
});

export const collections = { experiments, log, writeups };
