import { pool } from "../db";

export const postReview = async (
  contractId: string,
  reviewer_id: string,
  reviewee_id: string,
  rating: number,
  comment: string,
) => {
  const query =
    "INSERT INTO reviews (contract_id, reviewer_id, reviewee_id, rating, comment) VALUES ($1, $2, $3, $4, $5) RETURNING *";

  const result = await pool.query(query, [
    contractId,
    reviewer_id,
    reviewee_id,
    rating,
    comment,
  ]);

  return result.rows[0];
};

export const getReviewsByContractId = async (contractId: string) => {
  const query = "SELECT * FROM reviews WHERE contract_id = $1";

  const result = await pool.query(query, [contractId]);

  return result.rows;
};
