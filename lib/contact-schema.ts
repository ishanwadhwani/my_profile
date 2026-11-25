import { z } from "zod";

export const contactTopics = ["A role", "A project", "Just saying hi"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please add your name.").max(80, "That name is a bit long."),
  email: z.email("Please add a valid email address.").trim().max(120),
  topic: z.enum(contactTopics),
  message: z
    .string()
    .trim()
    .min(20, "A few more words, please. At least 20 characters.")
    .max(2000, "Please keep it under 2000 characters."),
  /** Honeypot. Real people never see or fill this. */
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
