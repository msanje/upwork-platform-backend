import { Router } from "express";
import { middleware } from "../middleware/auth";
import { Services } from "../types/zod/services";
import { createService } from "../queries/services";

const servicesRouter = Router();

servicesRouter.use(middleware);

// 3.
servicesRouter.post("/", async (req, res) => {
  const body = req.body;
  const { userId, role } = req.user;

  if (role !== "freelancer") {
    const response = res.status(401).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });

    return res.status(401).json(response);
  }

  const { title, description, category, pricingType, price, deliveryDays } =
    body;

  const service = {
    title,
    description,
    category,
    pricingType,
    price,
    deliveryDays,
  };

  try {
    Services.parse(service);
  } catch {
    const response = {
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    };

    return res.status(400).json(response);
  }

  try {
  } catch (error) {
    const response = {
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    };

    return res.status(400).json(response);
  }

  let result;

  try {
    result = await createService(
      userId,
      title,
      description,
      category,
      pricingType,
      price,
      deliveryDays,
    );
  } catch (error) {
    const response = {
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    };

    return res.status(400).json(response);
  }

  const response = {
    success: true,
    data: {
      id: result.id,
      freelancerId: result.freelancer_id,
      title: result.title,
      description: result.description,
      category: result.category,
      pricingType: result.pricing_type,
      price: result.price,
      deliveryDays: result.delivery_days,
      rating: result.rating,
      totalReviews: result.total_reviews,
    },
    error: null,
  };

  return res.status(200).json(response);
});

export default servicesRouter;
