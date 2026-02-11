// Create Signup and Login both freelancer and client

import { request } from "./setup";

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

export const auth = async () => {
  const ctx: AuthContext = {
    client: null,
    freelancer: null,
  };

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
    password: "password123",
    role: "freelancer",
  };

  await signUpFreelancer(newFreelancerData);

  const clientData = {
    email: "client@test.com",
    password: "password123",
  };

  const result_one = await loginClient(clientData);

  const clientUser = result_one.user;
  const JWT_TOKEN_CLIENT = result_one.token;

  ctx.client = {
    user: clientUser,
    token: JWT_TOKEN_CLIENT,
  };

  const freelancerData = {
    email: "freelancer@test.com",
    password: "password123",
  };

  const result_two = await loginFreelancer(freelancerData);

  const freelancerUser = result_two.user;
  const JWT_TOKEN_FREELANCER = result_two.token;

  ctx.freelancer = {
    user: freelancerUser,
    token: JWT_TOKEN_FREELANCER,
  };

  return ctx;
};
