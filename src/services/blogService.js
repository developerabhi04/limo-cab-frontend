import { apiRequest } from "../api/client";

export function getBlogs() {
    return apiRequest("/blogs");
}

export function getBlogById(blogId) {
    return apiRequest(`/blogs/${encodeURIComponent(blogId)}`);
}