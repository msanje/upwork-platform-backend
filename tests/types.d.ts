type AuthContext = {
  client: { user: Client; token: string } | null;
  freelancer: { user: Freelancer; token: string } | null;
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
