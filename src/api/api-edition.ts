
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
