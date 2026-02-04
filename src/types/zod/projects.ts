import z from "zod";

export const ProjectSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  budgetMin: z.number(),
  budgetMax: z.number(),
  deadline: z.string(),
  requiredSkills: z.array(z.string()),
});
