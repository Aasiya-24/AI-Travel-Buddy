import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface UpdateProfileData {
  name?: string;
  bio?: string;
  profile_image?: string;
  preferences?: any;
}

export interface UpdatePreferencesData {
  interests?: string[];
  budget_range?: string;
  travel_style?: string;
}

export interface ChangePasswordData {
  current_password: string;
  new_password: string;
}

export const userService = {
  // Get user profile
  async getProfile(): Promise<{ user: any }> {
    return api.get(API_ENDPOINTS.profile);
  },

  // Update profile
  async updateProfile(data: UpdateProfileData): Promise<{
    message: string;
    user: any;
  }> {
    return api.put(API_ENDPOINTS.profile, data);
  },

  // Update preferences
  async updatePreferences(data: UpdatePreferencesData): Promise<{
    message: string;
    preferences: any;
  }> {
    return api.put(API_ENDPOINTS.preferences, data);
  },

  // Change password
  async changePassword(data: ChangePasswordData): Promise<{
    message: string;
  }> {
    return api.post(API_ENDPOINTS.changePassword, data);
  },
};
