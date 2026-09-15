import { apiRequest } from "../api/client";

export function getServices() {
    return apiRequest("/services");
}

export function getServiceById(serviceId) {
    return apiRequest(`/services/${encodeURIComponent(serviceId)}`);
}