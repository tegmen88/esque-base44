
const API_URL = import.meta.env.VITE_STATS_API_URL

export function trackStats(type: "visit" | "pageview") {
    if (!API_URL) return

    void fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            type,
            page: window.location.pathname,
        }),
        keepalive: true,
    }).catch(() => {})
}
