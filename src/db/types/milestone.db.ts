export type MilestonesFromDB = {
  id: string;
  contract_id: string;
  title: string;
  description: string;
  amount: string;
  due_date: string;
  order_index: number;
  status: "pending" | "submitted" | "approved" | "rejected";
  submitted_at: string;
  approved_at: string;
};
