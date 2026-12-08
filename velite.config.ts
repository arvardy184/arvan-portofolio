import { defineCollection, defineConfig, s } from "velite";

const notes = defineCollection({
  name: "Note",
  pattern: "notes/**/*.{md,mdx}",
  schema: s.object({
    slug: s.path().transform((p) => p.replace(/^notes\//, "")),
    title: s.string().max(140),
    date: s.isodate(),
    excerpt: s.string().max(320).optional(),
    draft: s.boolean().default(false),
    body: s.markdown(),
  }),
});

const til = defineCollection({
  name: "Til",
  pattern: "til/**/*.{md,mdx}",
  schema: s.object({
    slug: s.path().transform((p) => p.replace(/^til\//, "")),
    title: s.string().max(140),
    date: s.isodate(),
    draft: s.boolean().default(false),
    body: s.markdown(),
  }),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { notes, til },
});
