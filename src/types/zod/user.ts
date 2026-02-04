import * as z from "zod";

export const SignUpUser = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
  role: z.optional(z.enum(["freelancer", "client"])),
  bio: z.optional(z.string()),
  skills: z.optional(z.array(z.string())),
  hourlyRate: z.optional(z.number()),
});

export const LoginUser = z.object({
  email: z.email(),
  password: z.string(),
});
