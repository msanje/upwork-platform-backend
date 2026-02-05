import { beforeEach, describe, expect, it, vi } from "vitest";
import { request } from "../setup";

describe("Test auth routes", () => {
  describe("Test /api/auth/signup", () => {
    it("returns message on successful user creation", async () => {
      const newUserData = {
        name: "testor",
        email: "test@test.com",
        password: "password123",
      };
      const res = await request.post("/api/auth/signup").send(newUserData);

      expect(res.body.success).toBeTruthy();
      expect(res.body.data.email).toEqual(newUserData.email);
      expect(typeof res.body.data.id).toBe("string");
    });
  });

  describe("Test /api/auth/login", () => {
    beforeEach(async () => {
      const newUserData = {
        name: "testor",
        email: "test@test.com",
        password: "password123",
      };
      const res = await request.post("/api/auth/signup").send(newUserData);

      expect(res.body.success).toBeTruthy();
      expect(res.body.data.email).toEqual(newUserData.email);
      expect(typeof res.body.data.id).toBe("string");
    });

    it("returns message on successful login", async () => {
      const userData = {
        email: "test@test.com",
        password: "password123",
      };

      const res = await request.post("/api/auth/login").send(userData);

      expect(res.body.success).toBeTruthy();
      expect(res.body.data.user.email).toEqual(userData.email);
      expect(typeof res.body.data.token).toBe("string");
    });
  });
});
