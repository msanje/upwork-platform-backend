import { beforeAll, describe, expect, it } from "vitest";
import { auth } from "../auth";
import { request } from "../setup";
import { postProject, postProposal } from "../helpers/utils";
import { milestones } from "../data";

describe("Test proposals routes", () => {
  let ctx: AuthContext;
  beforeAll(async () => {
    ctx = await auth();
  });

  it("Test /api/proposals/:proposalId/accept", async () => {
    // Login as client
    //// Create project
    // Login as freelancer
    //// Create proposal
    // Login as client again
    //// Accept the proposal from the freelancer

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

    const res_client = await request
      .put(`/api/proposals/${proposalId}/accept`)
      .send(milestones)
      .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

    const res_freelancer = await request
      .put(`/api/proposals/${proposalId}/accept`)
      .send(milestones)
      .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

    expect(res_client.body.success).toBeTruthy();
    expect(res_freelancer.body.success).toBeFalsy();
    expect(res_client.body.data.proposal.id).toEqual(proposalId);
    expect(res_client.body.data.contract.projectId).toEqual(projectId);
  });
});
