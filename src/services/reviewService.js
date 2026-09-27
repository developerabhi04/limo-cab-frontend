import { apiRequest } from "../api/client";


export function getReviews() {
    return apiRequest("/reviews");
}


export function verifyReviewToken(token) {
    return apiRequest(
        `/reviews/verify/${encodeURIComponent(token)}`
    );
}


export function createReview(reviewData) {
    return apiRequest("/reviews", {
        method: "POST",
        body: JSON.stringify(reviewData),
    });
}