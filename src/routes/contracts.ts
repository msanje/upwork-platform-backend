export type ContractFromDB = {
  id: string;
  project_id: string;
  freelancer_id: string;
  client_id: string;
  total_amount: string;
  status: "active" | "completed" | "cancelled";
  started_at: string;
  completed_at: string;
};
