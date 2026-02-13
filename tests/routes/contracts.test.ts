import { beforeAll, describe, expect, it } from "vitest";
import { auth } from "../auth";
import { request } from "../setup";
import { postProject, postProposal } from "../helpers/utils";
import { milestones } from "../data";

describe("Test contracts routes", () => {
  let ctx: AuthContext;
  beforeAll(async () => {
    ctx = await auth();
  });
  it("Test /api/contracts - GET all contracts for current user (both as client and freelancer)", async () => {
    const client = ctx.client!.user;
    const JWT_TOKEN_CLIENT = ctx.client!.token;

    const freelancer = ctx.freelancer!.user;
    const JWT_TOKEN_FREELANCER = ctx.freelancer!.token;

    const projectData = {
      title: "E-commerce Website Development",
      description: "Need a modern e-commerce platform with payment integration",
      category: "Web Development",
      budgetMin: 80000,
      budgetMax: 150000,
      deadline: "2026-03-15",
      requiredSkills: ["React", "Node.js", "MongoDB", "Payment Gateway"], // or []
    };

    const proposal = {
      coverLetter:
        "I have 5 years of experience building e-commerce platforms...",
      proposedPrice: 120000,
      estimatedDuration: 30,
    };

    let projectId: string;
    let proposalId: string;

    const result_project = await postProject(projectData, JWT_TOKEN_CLIENT);
    projectId = result_project.body.data.id;

    const result_proposal = await postProposal(
      proposal,
      projectId,
      JWT_TOKEN_FREELANCER,
    );

    proposalId = result_proposal.body.data.id;

    await request
      .put(`/api/proposals/${proposalId}/accept`)
      .send(milestones)
      .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

    const res_client = await request
      .get("/api/contracts")
      .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

    const res_freelancer = await request
      .get("/api/contracts")
      .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

    const res_test = await request.get("/api/contracts");

    const res_client_role_client = await request
      .get(`/api/contracts/?role=client`)
      .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

    const res_client_role_freelancer = await request
      .get(`/api/contracts/?role=freelancer`)
      .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

    const res_freelancer_role_freelancer = await request
      .get(`/api/contracts/?role=freelancer`)
      .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

    const res_freelancer_role_client = await request
      .get(`/api/contracts/?role=client`)
      .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

    expect(res_client_role_client.body.data[0].clientId).toEqual(client.id);
    expect(res_freelancer_role_freelancer.body.data[0].freelancerId).toEqual(
      freelancer.id,
    );

    expect(res_client_role_freelancer.body.data).toEqual([]);
    expect(res_freelancer_role_client.body.data).toEqual([]);
    ///

    expect(res_client.body.success).toBeTruthy();
    expect(res_freelancer.body.success).toBeTruthy();
    expect(res_test.body.success).toBeFalsy();
    expect(res_client.body.data[0].currentMilestone.status).toEqual("pending");
    expect(res_client.body.data[0].currentMilestone.status).not.toEqual(
      "approved",
    );
  });
});
