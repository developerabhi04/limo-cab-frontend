import { apiRequest } from "../api/client";

export function createBooking(bookingData) {
    return apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify(bookingData),
    });
}