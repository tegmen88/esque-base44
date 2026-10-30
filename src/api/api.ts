const API_BASE = import.meta.env.VITE_GALLERY_API_URL

export type GalleryImage = {
    key: string
    url: string
    lastModified?: string
}

export type GalleryPage = {
    images: GalleryImage[]
    nextToken: string | null
    hasMore: boolean
}

/*
=========================================================
PHOTOGENESQUE
=========================================================
*/

export async function getCountryRegions(
    country: string
): Promise<string[]> {
    const params = new URLSearchParams({ country })

    const res = await fetch(
        `${API_BASE}/photogenesque/regions?${params.toString()}`
    )

    if (!res.ok) {
        throw new Error("Could not load regions")
    }

    const data = await res.json()
    return data.regions ?? []
}

/*
=========================================================
PHOTOGENESQUE IMAGES — PAGINATION
=========================================================
*/

export async function getCountryImages(
    country: string,
    region: string,
    nextToken?: string | null
): Promise<GalleryPage> {
    const params = new URLSearchParams({
        country,
        region,
    })

    if (nextToken) {
        params.set("nextToken", nextToken)
    }

    const res = await fetch(
        `${API_BASE}/photogenesque/images?${params.toString()}`
    )

    if (!res.ok) {
        throw new Error("Could not load images")
    }

    const data = await res.json()

    return {
        images: data.images ?? [],
        nextToken: data.nextToken ?? null,
        hasMore: data.hasMore ?? false,
    }
}

/*
=========================================================
ARCHITECTESQUE
=========================================================
*/

export async function getArchitectCities(): Promise<string[]> {
    const res = await fetch(
        `${API_BASE}/architectesque/cities`
    )

    if (!res.ok) {
        throw new Error("Could not load cities")
    }

    const data = await res.json()
    return data.cities ?? []
}

/*
=========================================================
ARCHITECTESQUE IMAGES — PAGINATION
=========================================================
*/

export async function getArchitectGalleryImages(
    city: string,
    project: string,
    nextToken?: string | null
): Promise<GalleryPage> {
    const params = new URLSearchParams({
        city,
        project,
    })

    if (nextToken) {
        params.set("nextToken", nextToken)
    }

    const res = await fetch(
        `${API_BASE}/architectesque/images?${params.toString()}`
    )

    if (!res.ok) {
        throw new Error("Could not load architect gallery images")
    }

    const data = await res.json()

    return {
        images: data.images ?? [],
        nextToken: data.nextToken ?? null,
        hasMore: data.hasMore ?? false,
    }
}