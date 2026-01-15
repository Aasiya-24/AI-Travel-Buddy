import { api } from "@/lib/api";
import { API_ENDPOINTS } from "@/config/api";

export interface Booking {
  id: string;
  trip_id: string;
  type: "flight" | "hotel" | "activity";
  name: string;
  details: any;
  status: "pending" | "confirmed" | "cancelled";
  total_cost: number;
  booking_date: string;
  created_at: string;
}

export interface CreateBookingData {
  trip_id?: string;
  type: "flight" | "hotel" | "activity";
  name: string;
  details: any;
  total_cost: number;
}

export const bookingService = {
  // Get all bookings
  async getBookings(): Promise<{ bookings: Booking[]; count: number }> {
    return api.get(API_ENDPOINTS.bookings);
  },

  // Get booking by ID
  async getBookingById(id: string): Promise<{ booking: Booking }> {
    return api.get(API_ENDPOINTS.bookingById(id));
  },

  // Create booking
  async createBooking(data: CreateBookingData): Promise<{
    message: string;
    booking: Booking;
  }> {
    return api.post(API_ENDPOINTS.bookings, data);
  },

  // Cancel booking
  async cancelBooking(id: string): Promise<{ message: string }> {
    return api.delete(API_ENDPOINTS.bookingById(id));
  },
};
