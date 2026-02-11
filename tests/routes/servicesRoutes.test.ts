import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { request } from "../setup";
import { clearDatabase } from "../../src/helpers/db/clearDatabase";

describe("Test services route", () => {
  let JWT_TOKEN: string;
  let user: {
    id: string;
    name: string;
    email: string;
    role: "freelancer";
  };

  beforeEach(async () => {
    const newUserData = {
      name: "testor",
      email: "test_two@test.com",
      password: "password123",
      role: "freelancer",
    };
    await request.post("/api/auth/signup").send(newUserData);

    const userData = {
      email: "test_two@test.com",
      password: "password123",
    };

    const res_two = await request.post("/api/auth/login").send(userData);

    user = res_two.body.data.user;
    JWT_TOKEN = res_two.body.data.token;
  });

  it("returns message on successful services creation", async () => {
    const requestBody = {
      title: "Full-Stack Web Development",
      description: "I will build a complete web application using MERN stack",
      category: "Web Development",
      pricingType: "fixed",
      price: 50000,
      deliveryDays: 14,
    };

    const res = await request
      .post("/api/services")
      .send(requestBody)
      .set("Authorization", `Bearer ${JWT_TOKEN!}`);

    expect(res.body.success).toBeTruthy();
    expect(res.body.data.freelancerId).toEqual(user!.id);
  });
});
