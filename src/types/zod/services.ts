import z from "zod";

export const Services = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  pricingType: z.string(),
  price: z.number(),
  deliveryDays: z.number(),
});
