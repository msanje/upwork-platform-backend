export type UserFromDB = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "client" | "freelancer";
  bio: string;
  skills: string[];
  hourly_rate: string;
  profile_image: string;
  created_at: string;
};
