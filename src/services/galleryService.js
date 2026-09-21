import { apiRequest } from "../api/client";

export function getGallery() {
    return apiRequest("/gallery");
}