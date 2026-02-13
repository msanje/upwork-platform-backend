import { Router } from "express";
import { middleware } from "../middleware/auth";
import { getReviewsByContractId, postReview } from "../queries/reviews";
import { getContractByContractId } from "../queries/contract";
import { Review } from "../types/zod/reviews";

const reviewsRouter = Router();

reviewsRouter.use(middleware);

reviewsRouter.post("/", async (req, res) => {
  const body = req.body;
  const { userId, role } = req.user;
  const { contractId, rating, comment } = body;

  const reviewBody = { contractId, rating, comment };

  let contract: any;
  let review: any;

  try {
    Review.parse(reviewBody);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  try {
    contract = await getContractByContractId(contractId);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "CONTRACT_NOT_FOUND",
    });
  }

  if (contract.freelancer_id !== userId && contract.client_id !== userId) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "FORBIDDEN",
    });
  }

  if (contract.status !== "completed") {
    return res.status(400).json({
      success: false,
      data: null,
      error: "CONTRACT_NOT_COMPLETED",
    });
  }

  let reviews: any;
  try {
    reviews = await getReviewsByContractId(contractId);
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  const contract_reviews = reviews.filter(
    (review: any) => review.contract_id == contractId,
  );

  const alreadyReviewed = contract_reviews.some(
    (r: any) => r.reviewer_id === userId,
  );

  if (alreadyReviewed) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "ALREADY_REVIEWED",
    });
  }

  const reviewer_id = userId;
  const reviewee_id =
    userId == contract.freelancer_id
      ? contract.client_id
      : contract.freelancer_id;

  try {
    review = await postReview(
      contractId,
      reviewer_id,
      reviewee_id,
      rating,
      comment,
    );
  } catch (error) {
    return res.status(400).json({
      success: false,
      data: null,
      error: "INVALID_REQUEST",
    });
  }

  const response = {
    success: true,
    data: {
      id: review.id,
      contractId: review.contract_id,
      reviewerId: review.reviewer_id,
      revieweeId: review.reviewee_id,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.created_at,
    },
  };

  return res.status(201).json(response);
});

export default reviewsRouter;
