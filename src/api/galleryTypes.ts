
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
