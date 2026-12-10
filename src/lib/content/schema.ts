import { z } from "zod";
import { roomNames } from "../../config/rooms.ts";

const text = z.string().trim().min(1);
export const schema = z.object({
  tips: z.array(text).min(3).max(5).optional(),
  faq: z
    .array(z.object({ question: text, answer: text }))
    .min(3)
    .max(4)
    .optional(),
  caption: text.optional(),
  title: text.max(99),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  room: z.enum(roomNames),
  date: z.preprocess(
    (value) =>
      value instanceof Date ? value.toISOString().slice(0, 10) : value,
    z.iso.date(),
  ),
  readTime: z.number().int().positive(),
  heroImage: z.string().regex(/^\/images\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.jpg$/),
  heroAlt: text,
  excerpt: text,
  keywords: z.array(text).min(1),
  affiliate: z.boolean(),
  published: z.boolean().default(true),
});
export type Guide = z.infer<typeof schema> & { body: string };
