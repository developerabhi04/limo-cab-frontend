import API_BASE_URL from "./config";

export async function apiRequest(endpoint, options = {}) {
    const isFormData = options.body instanceof FormData;

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            ...(isFormData ? {} : { "Content-Type": "application/json" }),
            ...(options.headers || {}),
        },
    });

    const contentType = response.headers.get("content-type") || "";

    const data = contentType.includes("application/json")
        ? await response.json()
        : null;

    if (!response.ok) {
        const detail = data?.detail;

        let message = "Something went wrong. Please try again.";

        if (typeof detail === "string") {
            message = detail;
        } else if (Array.isArray(detail)) {
            message = detail
                .map((item) => item.msg)
                .filter(Boolean)
                .join(", ");
        }

        throw new Error(message);
    }

    return data;
}