type AuthContext = {
  client: { user: ClientUser; token: string } | null;
  freelancer: { user: FreelancerUser; token: string } | null;
};

type ClientUser = {
  id: string;
  name: string;
  email: string;
  role: "client";
};

type FreelancerUser = {
  id: string;
  name: string;
  email: string;
  role: "freelancer";
};

type Client = {
  name: string;
  email: string;
  role: string;
};

type Freelancer = {
  name: string;
  email: string;
  role: string;
};

type UserLogin = {
  email: string;
  password: string;
};

type ProjectData = {
  title: string;
  description: string;
  category: string;
  budgetMin: number;
  budgetMax: number;
  deadline: string;
  requiredSkills: string[];
};

type Proposal = {
  coverLetter: string;
  proposedPrice: number;
  estimatedDuration: number;
};

type ProposalResponse = {};
