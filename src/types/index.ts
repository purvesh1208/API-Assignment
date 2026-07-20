export interface User {
id: number;
  name?: string;
  fullName?: string;
  username?: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface AuthState {
  token: string | null;
  user: { name: string; email: string; role?: string } | null;
}