import { pool } from "../db";

export async function createService(
  freelancerId: string,
  title: string,
  description: string,
  category: string,
  pricingType: string,
  price: number,
  deliveryDays: number,
) {
  const query =
    "INSERT INTO services (freelancer_id, title, description, category, pricing_type, price, delivery_days) values ($1, $2, $3, $4, $5, $6, $7) RETURNING *";

  const result = await pool.query(query, [
    freelancerId,
    title,
    description,
    category,
    pricingType,
    price,
    deliveryDays,
  ]);

  return result.rows[0];
}
