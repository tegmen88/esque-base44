import type {GalleryPage} from "./galleryTypes.ts";


const API_BASE = import.meta.env.VITE_GALLERY_API_URL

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
