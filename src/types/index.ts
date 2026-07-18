export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface AuthState {
  token: string | null;
  user: { name: string; email: string; role?: string } | null;
}