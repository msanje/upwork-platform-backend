import z from "zod";

export const Milestones = z.array(
  z.object({
    title: z.string(),
    description: z.string(),
    amount: z.number(),
    dueDate: z.string(),
  }),
);
