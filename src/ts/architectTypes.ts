
export type ArchitectSection =
    | {
    type: "image-text" | "full-image"
    title: string
    image: string
    text?: string
    caption?: string
    href?: string
}
    | {
    type: "two-images"
    title: string
    images?: string[]
    caption?: string
    href?: string
}
    | {
    type: "video"
    url?: string
    caption?: string
}
    | {
    type: "quote"
    text: string
}
    | {
    type: "arch-magazine"
    archUrl?: string
}

export type ArchitectProject = {
    slug?: string
    title: string
    city: string
    location: string
    year: string | number
    subtitle?: string
    period?: string
    periodDescription?: string
    styles?: string
    materials?: string
    bestTime?: string
    architectureNotes?: string
    architectureNotesUrl?: string

    map?: {
        lng: number
        lat: number
        zoom: number
    }

    hero: string
    detailImage?: string
    magazineCover?: string
    intro?: string

    sections: ArchitectSection[]
}
