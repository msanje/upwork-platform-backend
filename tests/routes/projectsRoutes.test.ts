import { beforeEach, describe, expect, it } from "vitest";
import { request } from "../setup";

describe("Test projects routes", () => {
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
      email: "test_three@test.com",
      password: "password123",
      role: "client",
    };
    const res = await request.post("/api/auth/signup").send(newUserData);

    const userData = {
      email: "test_three@test.com",
      password: "password123",
    };

    const res_two = await request.post("/api/auth/login").send(userData);

    user = res_two.body.data.user;
    JWT_TOKEN = res_two.body.data.token;
  });

  describe("Test POST /api/projects", () => {
    it("returns message on successful project creation", async () => {
      const projectData = {
        title: "E-commerce Website Development",
        description:
          "Need a modern e-commerce platform with payment integration",
        category: "Web Development",
        budgetMin: 80000,
        budgetMax: 150000,
        deadline: "2026-03-15",
        requiredSkills: ["React", "Node.js", "MongoDB", "Payment Gateway"], // or []
      };

      const res = await request
        .post("/api/projects")
        .send(projectData)
        .set("Authorization", `Bearer ${JWT_TOKEN}`);

      expect(res.body.success).toBeTruthy();
      expect(res.body.data.status).toEqual("open");
    });
  });

  // AT_HERE: Test
  // describe("Test GET /api/projects", () => {});
});
