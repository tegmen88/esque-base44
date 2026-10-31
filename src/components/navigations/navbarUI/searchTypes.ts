
export type SearchCategory =
    | "all"
    | "architectesque"
    | "photogenesque"
    | "bibliothesque"

export type SearchResultCategory = Exclude<
    SearchCategory,
    "all"
>

export type SearchResult = {
    id: string
    category: SearchResultCategory
    title: string
    subtitle?: string
    location?: string
    image: string
    url: string
}

export const searchCategories: {
    value: SearchCategory
    label: string
}[] = [
    { value: "all", label: "All" },
    { value: "architectesque", label: "Architectésque" },
    { value: "photogenesque", label: "Photogénésque" },
    { value: "bibliothesque", label: "Bibliothésque" },
]

export const searchCategoryLabels: Record<
    SearchResultCategory,
    string
> = {
    architectesque: "Architectésque",
    photogenesque: "Photogénésque",
    bibliothesque: "Bibliothésque",
}
