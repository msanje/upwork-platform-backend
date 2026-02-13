import z from "zod";

export const Review = z.object({
  contractId: z.string(),
  rating: z.number(),
  comment: z.string(),
});
