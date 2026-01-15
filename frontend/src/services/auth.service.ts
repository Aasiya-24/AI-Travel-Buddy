import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  profile_image?: string;
  bio?: string;
  preferences?: any;
  trips_count?: number;
  destinations_visited?: string[];
  created_at?: string;
  email_verified?: boolean;
}

export interface AuthResponse {
  message: string;
  user: User;
  access_token: string;
  refresh_token: string;
}

export const authService = {
  // Register new user
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.register, data);

    // Store tokens
    if (response.access_token) {
      localStorage.setItem("access_token", response.access_token);
      localStorage.setItem("refresh_token", response.refresh_token);
    }

    return response;
  },

  // Login user
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      API_ENDPOINTS.login,
      credentials
    );

    // Store tokens
    if (response.access_token) {
      localStorage.setItem("access_token", response.access_token);
      localStorage.setItem("refresh_token", response.refresh_token);
    }

    return response;
  },

  // Get current user
  async getCurrentUser(): Promise<{ user: User }> {
    return api.get<{ user: User }>(API_ENDPOINTS.me);
  },

  // Logout
  logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "/login";
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem("access_token");
  },

  // Get access token
  getAccessToken(): string | null {
    return localStorage.getItem("access_token");
  },
};
