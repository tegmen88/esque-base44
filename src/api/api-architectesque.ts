import type {GalleryPage} from "./galleryTypes.ts";


const API_BASE = import.meta.env.VITE_GALLERY_API_URL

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
