import { request } from "../setup";

export const postProject = async (projectData: ProjectData, token: string) => {
  const res = await request
    .post("/api/projects")
    .send(projectData)
    .set("Authorization", `Bearer ${token}`);

  return res;
};

export const postProposal = async (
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
