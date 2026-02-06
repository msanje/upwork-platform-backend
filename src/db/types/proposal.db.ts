export type ProposalFromDB = {
  id: string;
  project_id: string;
  freelancer_id: string;
  cover_letter: string;
  proposed_price: string;
  estimated_duration: string;
  status: "pending" | "accepted" | "rejected";
  submitted_at: string;
};
