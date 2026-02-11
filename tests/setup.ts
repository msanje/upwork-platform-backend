import { afterAll } from "vitest";
import { app } from "../src/app";
import supertest from "supertest";
import { clearDatabase } from "../src/helpers/db/clearDatabase";

const request = supertest(app);

afterAll(async () => {
  await clearDatabase();
});

export { request };
