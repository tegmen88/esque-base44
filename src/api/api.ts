const API_BASE = import.meta.env.VITE_GALLERY_API_URL

export type GalleryImage = {
    key: string
    url: string
    lastModified?: string
}

/*
=========================================================
PHOTOGENESQUE
=========================================================
*/

export async function getCountryRegions(
    country: string
): Promise<string[]> {

    const res = await fetch(
        `${API_BASE}/photogenesque/regions?country=${country}`
    )

    if (!res.ok) {
        throw new Error("Could not load regions")
    }

    const data = await res.json()

    return data.regions ?? []
}

export async function getCountryImages(
    country: string,
    region: string
): Promise<GalleryImage[]> {

    const params = new URLSearchParams({
        country,
        region,
    })

    const res = await fetch(
        `${API_BASE}/photogenesque/images?${params.toString()}`
    )

    if (!res.ok) {
        throw new Error("Could not load images")
    }

    const data = await res.json()

    return data.images ?? []
}

export async function getArchitectGalleryImages(
    project: string
): Promise<GalleryImage[]> {
    const params = new URLSearchParams({ project })

    const res = await fetch(
        `${API_BASE}/architectesque/images?${params.toString()}`
    )

    if (!res.ok) {
        throw new Error("Could not load architect gallery images")
    }

    const data = await res.json()
    return data.images ?? []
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

export async function getArchitectImages(
    city: string
): Promise<GalleryImage[]> {

    const params = new URLSearchParams({
        city,
    })

    const res = await fetch(
        `${API_BASE}/architectesque/images?${params.toString()}`
    )

    if (!res.ok) {
        throw new Error("Could not load images")
    }

    const data = await res.json()

    return data.images ?? []
}