import type {SearchResult} from "../components/navigations/navbarUI/searchTypes.ts";

export interface Edition {
    slug: string
    title: string
    region: string
    year: number
    description: string
    pdf: string
    cover: string | null
}

const API_URL = import.meta.env.VITE_EDITION_API_URL

export async function getEditions(): Promise<Edition[]> {
    if (!API_URL) {
        throw new Error("VITE_EDITION_API_URL saknas")
    }

    const response = await fetch(
        `${API_URL}/bibliothesque/editions`
    )

    if (!response.ok) {
        throw new Error("Could not load editions")
    }

    return response.json()
}

export async function getEdition(
    slug: string
): Promise<Edition | undefined> {
    if (!API_URL) {
        throw new Error("VITE_EDITION_API_URL saknas")
    }

    const response = await fetch(
        `${API_URL}/bibliothesque/editions/${encodeURIComponent(slug)}`
    )

    if (response.status === 404) {
        return undefined
    }

    if (!response.ok) {
        throw new Error("Could not load edition")
    }

    return response.json()
}

export async function searchBibliothesque(
    query: string
): Promise<SearchResult[]> {
    const editions = await getEditions()

    const normalizedQuery = query
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()

    if (!normalizedQuery) return []

    return editions
        .filter((edition) => {
            const searchText = [
                edition.title,
                edition.description,
                edition.region,
                edition.year.toString(),
            ]
                .join(" ")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLowerCase()

            return searchText.includes(normalizedQuery)
        })
        .map((edition) => ({
            id: `bibliothesque-${edition.slug}`,
            category: "bibliothesque" as const,
            title: edition.title,
            subtitle: edition.description,
            location: edition.region,
            image: edition.cover ?? "",
            url: `/bibliothesque/${edition.slug}`,
        }))
}
