import { apiRequest } from "../api/client";

export function createContactMessage(contactData) {
    return apiRequest("/contact", {
        method: "POST",
        body: JSON.stringify(contactData),
    });
}