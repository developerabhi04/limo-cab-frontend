import { apiRequest } from "../api/client";

export function getReviews() {
    return apiRequest("/reviews");
}

export function createReview(reviewData) {
    return apiRequest("/reviews", {
        method: "POST",
        body: JSON.stringify(reviewData),
    });
}