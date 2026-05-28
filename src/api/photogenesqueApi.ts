const API_BASE = import.meta.env.VITE_GALLERY_API_URL
//console.log("VITE_GALLERY_API_URL:", API_BASE)

export type GalleryImage = {
    key: string
    url: string
    lastModified?: string
}

export async function getCountryRegions(country: string): Promise<string[]> {
    const res = await fetch(`${API_BASE}/photogenesque/regions?country=${country}`)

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

    const res = await fetch(`${API_BASE}/photogenesque/images?${params.toString()}`)

    if (!res.ok) {
        throw new Error("Could not load images")
    }

    const data = await res.json()
    return data.images ?? []
}