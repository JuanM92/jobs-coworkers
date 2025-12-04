export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  specialty: string;
  address: string;
  createdAt: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}