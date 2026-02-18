export type User = {
  id: string;
  role: "USER" | "ADMIN";
  email: string;
  name: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};
