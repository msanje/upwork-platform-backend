import { Pool } from "pg";
import "dotenv/config";

export const pool = new Pool({
  connectionString:
    process.env.NODE_ENV === "test"
      ? process.env.DATABASE_URL_FOR_TEST
      : process.env.DATABASE_URL,
});

pool.on("connect", () => {
  console.log("Connected to the DATABASE");
});
