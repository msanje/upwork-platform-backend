import { beforeAll, describe, it, expect } from "vitest";
import { request } from "../setup";
import { auth } from "../auth";
import { postProject, postProposal } from "../helpers/utils";
import { milestones, projectData, proposal } from "../data";

describe("Test /api/milestones", () => {
  let ctx: AuthContext;

  beforeAll(async () => {
    ctx = await auth();
  });

  describe("PUT /:milestoneId/submit", () => {
    it("Test milestone submit", async () => {
      const client = ctx.client!.user;
      const JWT_TOKEN_CLIENT = ctx.client!.token;

      const freelancer = ctx.freelancer!.user;
      const JWT_TOKEN_FREELANCER = ctx.freelancer!.token;

      let projectId: string;

      const project = await postProject(projectData, JWT_TOKEN_CLIENT);

      projectId = project.body.data.id;

      const result = await postProposal(
        proposal,
        projectId,
        JWT_TOKEN_FREELANCER,
      );

      let proposalId = result.body.data.id;

      const result_two = await request
        .put(`/api/proposals/${proposalId}/accept`)
        .send(milestones)
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      const response_milestones = result_two.body.data.milestones;

      let milestoneId: string = response_milestones[0].id;

      const result_client = await request
        .put(`/api/milestones/${milestoneId}/submit`)
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      const result_freelancer = await request
        .put(`/api/milestones/${milestoneId}/submit`)
        .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

      expect(result_client.body.success).toBeFalsy();
      expect(result_freelancer.body.success).toBeTruthy();
      expect(result_freelancer.body.data.status).toEqual("submitted");
      expect(result_freelancer.body.data.title).toEqual(
        milestones.milestones[0]!.title,
      );
    });
  });

  describe("PUT /:milestoneId/approve", () => {
    it("Test milestone submit", async () => {
      const client = ctx.client!.user;
      const JWT_TOKEN_CLIENT = ctx.client!.token;

      const freelancer = ctx.freelancer!.user;
      const JWT_TOKEN_FREELANCER = ctx.freelancer!.token;

      let projectId: string;

      const project = await postProject(projectData, JWT_TOKEN_CLIENT);

      projectId = project.body.data.id;

      const result = await postProposal(
        proposal,
        projectId,
        JWT_TOKEN_FREELANCER,
      );

      let proposalId = result.body.data.id;

      const result_two = await request
        .put(`/api/proposals/${proposalId}/accept`)
        .send(milestones)
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      const response_milestones = result_two.body.data.milestones;

      let milestoneId: string = response_milestones[0].id;

      const result_client = await request
        .put(`/api/milestones/${milestoneId}/submit`)
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      const result_freelancer = await request
        .put(`/api/milestones/${milestoneId}/submit`)
        .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

      const result_client_approve = await request
        .put(`/api/milestones/${milestoneId}/approve`)
        .set("Authorization", `Bearer ${JWT_TOKEN_CLIENT}`);

      const result_freelancer_approve = await request
        .put(`/api/milestones/${milestoneId}/approve`)
        .set("Authorization", `Bearer ${JWT_TOKEN_FREELANCER}`);

      expect(result_client.body.success).toBeFalsy();
      expect(result_client_approve.body.success).toBeTruthy();
      expect(result_freelancer_approve.body.success).toBeFalsy();
      expect(result_freelancer.body.success).toBeTruthy();
      expect(result_freelancer.body.data.status).toEqual("submitted");
      expect(result_freelancer.body.data.title).toEqual(
        milestones.milestones[0]!.title,
      );
    });
  });
});
