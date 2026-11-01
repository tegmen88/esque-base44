
import type { GalleryPage } from "./galleryTypes"

import { architectProjects } from "../ts/architectProjects"

import type {
    SearchResult,
} from "../components/navigations/navbarUI/searchTypes"

/*
=========================================================
CONFIGURATION
=========================================================
*/

const API_BASE = import.meta.env.VITE_GALLERY_API_URL

/*
=========================================================
ARCHITECTESQUE SEARCH INDEX
=========================================================
*/

export type ArchitectSearchResult = SearchResult & {
    searchText: string
}

export const architectSearchIndex: ArchitectSearchResult[] =
    Object.entries(architectProjects).map(([slug, project]) => ({
        id: `architectesque-${slug}`,
        category: "architectesque",
        title: project.title,
        subtitle: project.subtitle ?? "",
        location: project.location,
        image: project.hero,
        url: `/architectesque/${slug}`,

        searchText: [
            project.title,
            project.subtitle,
            project.location,
            project.city,
            project.intro,
            project.architectureNotes,
            project.styles,
            project.materials,
            project.period,
            project.periodDescription,
        ]
            .filter(Boolean)
            .join(" ")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase(),
    }))

/*
=========================================================
ARCHITECTESQUE CITIES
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

const ARTICLES_API_BASE =
    import.meta.env.VITE_PHOTOGENESE_COUNTRIES_API_URL

export async function getArchitectArticles() {
    const res = await fetch(
        `${ARTICLES_API_BASE}/architectesque/articles`
    )

    if (!res.ok) {
        throw new Error("Could not load architecture articles")
    }

    const data = await res.json()
    return data.articles
}

export async function getArchitectArticle(slug: string) {
    const res = await fetch(
        `${ARTICLES_API_BASE}/architectesque/article?slug=${encodeURIComponent(slug)}`
    )

    if (!res.ok) {
        throw new Error("Could not load architecture article")
    }

    const data = await res.json()
    return data.article
}