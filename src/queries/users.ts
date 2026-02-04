import { pool } from "../db";

export async function createUser(
  name: string,
  email: string,
  password: string,
  role: "freelancer" | "client",
  bio: string,
  skills: string[],
  hourlyRate: number,
) {
  const query =
    "INSERT INTO users (name, email, password, role, bio, skills, hourly_rate) values ($1, $2, $3, $4, $5, $6, $7) RETURNING *";

  const result = await pool.query(query, [
    name,
    email,
    password,
    role,
    bio,
    JSON.stringify(skills),
    hourlyRate,
  ]);

  return result.rows[0];
}

export async function getUser(email: string, password: string) {
  const query = "SELECT * FROM users WHERE email = $1";

  const result = await pool.query(query, [email]);

  return result.rows[0];
}
