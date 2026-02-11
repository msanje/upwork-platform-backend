import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { request } from "../setup";
import { clearDatabase } from "../../src/helpers/db/clearDatabase";

const signUpFreelancer = async (freelancerData: Freelancer) => {
  const result = await request.post("/api/auth/signup").send(freelancerData);

  return result;
};

const signUpClient = async (clientData: Client) => {
  const result = await request.post("/api/auth/signup").send(clientData);

  return result;
};

const loginFreelancer = async (freelancerData: UserLogin) => {
  const res = await request.post("/api/auth/login").send(freelancerData);

  // STATE: I am evaluating why res.body is returning empty object
  const user = res.body.data.user;
  const token = res.body.data.token;

  return { user, token };
};

const loginClient = async (clientData: UserLogin) => {
  const res = await request.post("/api/auth/login").send(clientData);

  const user = res.body.data.user;
  const token = res.body.data.token;

  return { user, token };
};

const postProject = async (projectData: ProjectData, token: string) => {
  const res = await request
    .post("/api/projects")
    .send(projectData)
    .set("Authorization", `Bearer ${token}`);

  return res;
};

const postProposal = async (
  proposal: Proposal,
  projectId: string,
  token: string,
) => {
  const res = await request
    .post(`/api/projects/${projectId}/proposals`)
    .send(proposal)
    .set("Authorization", `Bearer ${token}`);

  return res;
};

describe("Test projects routes", () => {
  let JWT_TOKEN_CLIENT: string;
  let JWT_TOKEN_FREELANCER: string;

  let clientUser: Client;
  let freelancerUser: Freelancer;

  // Create Signup and Login both freelancer and client
  const auth = () => {
    beforeEach(async () => {
      const newClientData = {
        name: "client",
        email: "client@test.com",
        password: "password123",
        role: "client",
      };

      await signUpClient(newClientData);

      const newFreelancerData = {
        name: "freelancer",
        email: "freelancer@test.com",
        password: "password333",
        role: "freelancer",
      };

      await signUpFreelancer(newFreelancerData);

      const clientData = {
        email: "client@test.com",
        password: "password123",
      };

      const result_one = await loginClient(clientData);

      clientUser = result_one.user;
      JWT_TOKEN_CLIENT = result_one.token;

      const freelancerData = {
        email: "freelancer@test.com",
        password: "password333",
      };

      const result_two = await loginFreelancer(freelancerData);

      freelancerUser = result_two.user;
      JWT_TOKEN_FREELANCER = result_two.token;
    });
  };

  describe("Test POST /api/projects", () => {
    auth();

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

      const result_one = await postProject(projectData, JWT_TOKEN_CLIENT);
      const result_two = await postProject(projectData, JWT_TOKEN_FREELANCER);

      expect(result_one.body.success).toBeTruthy();
      expect(result_one.body.data.status).toEqual("open");
      expect(result_two.body.success).toBeFalsy();
    });
  });

  describe("Test GET /api/projects", () => {
    auth();

    beforeEach(async () => {
      let project: ProjectData;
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

      await postProject(projectData, JWT_TOKEN_CLIENT);

      const result = await postProject(projectData, JWT_TOKEN_CLIENT);

      project = result.body.data;
    });

    it("returns message on successful project fetch", async () => {
      const res = await request
        .get("/api/projects")
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      expect(res.body.success).toBeTruthy();
      expect(res.body.data[0].title).toEqual("E-commerce Website Development");
    });
  });

  describe("Test POST /api/projects/:projectId/proposals (freelancers Only)", () => {
    auth();
    let projectId: string;
    beforeEach(async () => {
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

      const result = await postProject(projectData, JWT_TOKEN_CLIENT);

      projectId = result.body.data.id;
    });

    it("returns message on successful proposal creation", async () => {
      const proposal = {
        coverLetter:
          "I have 5 years of experience building e-commerce platforms...",
        proposedPrice: 120000,
        estimatedDuration: 30,
      };

      const result = await postProposal(
        proposal,
        projectId,
        JWT_TOKEN_FREELANCER,
      );

      expect(result.body.success).toBeTruthy();
      expect(result.body.data.coverLetter).toEqual(proposal.coverLetter);
      expect(result.body.data.status).toEqual("pending");
    });
  });

  describe("Test GET /api/projects/:projectId/proposals (clients Only - Own Projects)", () => {
    auth();

    let projectId: string;
    let proposal: Proposal;
    let proposalResponse: any;
    let projectData: ProjectData;

    beforeEach(async () => {
      projectData = {
        title: "E-commerce Website Development",
        description:
          "Need a modern e-commerce platform with payment integration",
        category: "Web Development",
        budgetMin: 80000,
        budgetMax: 150000,
        deadline: "2026-03-15",
        requiredSkills: ["React", "Node.js", "MongoDB", "Payment Gateway"], // or []
      };

      proposal = {
        coverLetter:
          "I have 5 years of experience building e-commerce platforms...",
        proposedPrice: 120000,
        estimatedDuration: 30,
      };

      const result = await postProject(projectData, JWT_TOKEN_CLIENT);

      projectId = result.body.data.id;

      proposalResponse = await postProposal(
        proposal,
        projectId,
        JWT_TOKEN_FREELANCER,
      );
    });

    it("returns message on successful proposal fetch for specific project", async () => {
      const res_client = await request
        .get(`/api/projects/${projectId}/proposals`)
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      const res_freelancer = await request
        .get(`/api/projects/${projectId}/proposals`)
        .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

      expect(res_client.body.success).toBeTruthy();
      expect(res_freelancer.body.success).toBeFalsy();
      expect(res_client.body).not.toBeNull();
      expect(res_client.body.data).not.toBeNull();
      expect(res_client.body.data[0].id).toEqual(proposalResponse.body.data.id);
    });
  });
});

afterAll(async () => {
  await clearDatabase();
});
