import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const caseStudies = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/case-studies",
    generateId: ({ entry }) => entry.slice(entry.lastIndexOf("/") + 1, -3),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    thumbnail: z.string().optional(),
    projectDetails: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          highlight: z.boolean().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { caseStudies };
