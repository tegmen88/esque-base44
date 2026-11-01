import type {SearchCategory, SearchResult} from "../components/navigations/navbarUI/searchTypes.ts";


const API_URL = import.meta.env.VITE_SEARCH_API_URL;

export interface SearchResponse {
    query: string;
    category: SearchCategory;
    total: number;
    results: SearchResult[];
}

export async function searchEsque(
    query: string,
    category: SearchCategory = "all",
    signal?: AbortSignal
): Promise<SearchResponse> {
    if (!query.trim()) {
        return {
            query: "",
            category,
            total: 0,
            results: []
        };
    }

    if (!API_URL) {
        throw new Error("VITE_SEARCH_API_URL saknas");
    }

    const url = new URL(API_URL);

    url.searchParams.set("q", query.trim());
    url.searchParams.set("category", category);

    const response = await fetch(url.toString(), {
        method: "GET",
        signal
    });

    if (!response.ok) {
        throw new Error(
            `Search API error: ${response.status}`
        );
    }

    return (await response.json()) as SearchResponse;
}
