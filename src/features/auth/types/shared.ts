export type AuthUser = {
  id: string;
  email: string;
  userName: string;
  role: "ADMIN" | "USER";
};
export type AuthResponse = { message: string; user: AuthUser };
export type MeResponse = { user: AuthUser | null };
