import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/data/posts" }),
  schema: z.object({
    title: z.string(),
    link: z.string().optional(),
    featured: z.array(
      z.object({
        organization: z.string().optional(),
        location: z.string().optional(),
        date: z.string().optional(),
        link: z.string().optional(),
      }),
    ),
    description: z.string(),
    images: z
      .array(
        z.object({
          url: z.string(),
          alt: z.string(),
        }),
      )
      .nonempty()
      .optional(),
  }),
});

export const collections = { posts };
