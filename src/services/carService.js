import { apiRequest } from "../api/client";

export function getCars() {
    return apiRequest("/cars");
}

export function getCarById(carId) {
    return apiRequest(`/cars/${encodeURIComponent(carId)}`);
}