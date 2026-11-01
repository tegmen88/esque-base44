
import { useParams } from "react-router-dom"
import { useEffect, useMemo, useRef, useState } from "react"

import ArchiveFilterBar from "../components/filters/ArchiveFilterBar.tsx"

import {
    getCountryImages,
    getCountryRegions,
} from "../api/api-photogenesque"

import type { GalleryImage } from "../api/galleryTypes"

import { photos } from "../ts/photosNew.ts"
import type { Country } from "../ts/photosNew.ts"

type ArchiveState = {
    images: GalleryImage[]
    nextToken: string | null
    hasMore: boolean
    loading: boolean
    loadingMore: boolean
}

const initialArchiveState: ArchiveState = {
    images: [],
    nextToken: null,
    hasMore: false,
    loading: true,
    loadingMore: false,
}

type CountryArchiveProps = {
    country: Country
}

export default function PhotogenesqueCountry() {
    const { country } = useParams<{ country: Country }>()

    const validCountry: Country | null =
        country && country in photos
            ? country
            : null

    if (!validCountry) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-white px-6">
                <div className="text-center">
                    <p className="mb-4 text-xs tracking-[0.3em] text-black/40">
                        PHOTOGÉNÉSQUE
                    </p>

                    <h1 className="text-4xl">
                        Not found
                    </h1>
                </div>
            </section>
        )
    }

    return (
        <CountryArchive
            key={validCountry}
            country={validCountry}
        />
    )
}

function CountryArchive({ country }: CountryArchiveProps) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null)
    const [region, setRegion] = useState("All")
    const [regions, setRegions] = useState<string[]>([])
    const [sort, setSort] = useState("newest")
    const [search, setSearch] = useState("")

    return (
        <CountryRegionArchive
            key={`${country}:${region}`}
            country={country}
            region={region}
            setRegion={setRegion}
            regions={regions}
            setRegions={setRegions}
            sort={sort}
            setSort={setSort}
            search={search}
            setSearch={setSearch}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
        />
    )
}

type CountryRegionArchiveProps = {
    country: Country
    region: string
    setRegion: React.Dispatch<React.SetStateAction<string>>
    regions: string[]
    setRegions: React.Dispatch<React.SetStateAction<string[]>>
    sort: string
    setSort: React.Dispatch<React.SetStateAction<string>>
    search: string
    setSearch: React.Dispatch<React.SetStateAction<string>>
    activeIndex: number | null
    setActiveIndex: React.Dispatch<React.SetStateAction<number | null>>
}

function CountryRegionArchive({
                                  country,
                                  region,
                                  setRegion,
                                  regions,
                                  setRegions,
                                  sort,
                                  setSort,
                                  search,
                                  setSearch,
                                  activeIndex,
                                  setActiveIndex,
                              }: CountryRegionArchiveProps) {
    const [archive, setArchive] = useState<ArchiveState>(initialArchiveState)

    const loadMoreRef = useRef<HTMLDivElement | null>(null)
    const loadingMoreRef = useRef(false)
    const requestIdRef = useRef(0)

    const {
        images,
        nextToken,
        hasMore,
        loading,
        loadingMore,
    } = archive

    /*
    =============================================================
    LOAD REGIONS
    =============================================================
    */

    useEffect(() => {
        let cancelled = false

        async function loadRegions() {
            try {
                const result = await getCountryRegions(country)

                if (!cancelled) {
                    setRegions(result)
                }
            } catch (error) {
                if (!cancelled) {
                    console.error(error)
                    setRegions([])
                }
            }
        }

        void loadRegions()

        return () => {
            cancelled = true
        }
    }, [country, setRegions])

    /*
    =============================================================
    LOAD FIRST 20 IMAGES
    =============================================================
    */

    useEffect(() => {
        const requestIds = requestIdRef
        const requestId = ++requestIds.current
        let cancelled = false

        async function loadImages() {
            try {
                const result = await getCountryImages(country, region)

                if (cancelled || requestId !== requestIds.current) {
                    return
                }

                setArchive({
                    images: result.images,
                    nextToken: result.nextToken,
                    hasMore: result.hasMore,
                    loading: false,
                    loadingMore: false,
                })
            } catch (error) {
                if (cancelled || requestId !== requestIds.current) {
                    return
                }

                console.error(error)

                setArchive({
                    images: [],
                    nextToken: null,
                    hasMore: false,
                    loading: false,
                    loadingMore: false,
                })
            }
        }

        void loadImages()

        return () => {
            cancelled = true
            requestIds.current++
        }
    }, [country, region])

    /*
    =============================================================
    LOAD MORE IMAGES ON SCROLL
    =============================================================
    */

    useEffect(() => {
        const element = loadMoreRef.current

        if (
            !element ||
            loading ||
            !hasMore ||
            !nextToken
        ) {
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting || loadingMoreRef.current) {
                    return
                }

                loadingMoreRef.current = true

                setArchive((previous) => ({
                    ...previous,
                    loadingMore: true,
                }))

                const requestId = requestIdRef.current

                getCountryImages(country, region, nextToken)
                    .then((result) => {
                        if (requestId !== requestIdRef.current) {
                            return
                        }

                        setArchive((previous) => {
                            const existing = new Set(
                                previous.images.map((img) => img.key)
                            )

                            const newImages = result.images.filter(
                                (img) => !existing.has(img.key)
                            )

                            return {
                                ...previous,
                                images: [...previous.images, ...newImages],
                                nextToken: result.nextToken,
                                hasMore: result.hasMore,
                            }
                        })
                    })
                    .catch((error) => {
                        if (requestId !== requestIdRef.current) {
                            return
                        }

                        console.error(error)

                        setArchive((previous) => ({
                            ...previous,
                            hasMore: false,
                        }))
                    })
                    .finally(() => {
                        if (requestId === requestIdRef.current) {
                            loadingMoreRef.current = false

                            setArchive((previous) => ({
                                ...previous,
                                loadingMore: false,
                            }))
                        }
                    })
            },
            {
                rootMargin: "400px",
            }
        )

        observer.observe(element)

        return () => observer.disconnect()
    }, [country, region, loading, hasMore, nextToken])

    /*
    =============================================================
    FILTER + SORT
    =============================================================
    */

    const filteredImages = useMemo(() => {
        let result = [...images]

        if (search) {
            result = result.filter((img) =>
                img.key
                    .toLowerCase()
                    .includes(search.toLowerCase())
            )
        }

        if (sort === "alphabetical") {
            result.sort((a, b) =>
                a.key.localeCompare(b.key)
            )
        }

        if (sort === "alphabetical-desc") {
            result.sort((a, b) =>
                b.key.localeCompare(a.key)
            )
        }

        if (sort === "newest") {
            result.sort(
                (a, b) =>
                    new Date(b.lastModified ?? 0).getTime() -
                    new Date(a.lastModified ?? 0).getTime()
            )
        }

        if (sort === "oldest") {
            result.sort(
                (a, b) =>
                    new Date(a.lastModified ?? 0).getTime() -
                    new Date(b.lastModified ?? 0).getTime()
            )
        }

        return result
    }, [images, search, sort])

    /*
    =============================================================
    LOCK BODY WHEN LIGHTBOX IS OPEN
    =============================================================
    */

    useEffect(() => {
        const previousOverflow = document.body.style.overflow

        document.body.style.overflow =
            activeIndex !== null ? "hidden" : "auto"

        return () => {
            document.body.style.overflow = previousOverflow
        }
    }, [activeIndex])

    /*
    =============================================================
    KEYBOARD NAVIGATION
    =============================================================
    */

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (
                activeIndex === null ||
                filteredImages.length === 0
            ) {
                return
            }

            if (e.key === "Escape") {
                setActiveIndex(null)
            }

            if (e.key === "ArrowRight") {
                setActiveIndex((prev) =>
                    prev !== null
                        ? (prev + 1) % filteredImages.length
                        : null
                )
            }

            if (e.key === "ArrowLeft") {
                setActiveIndex((prev) =>
                    prev !== null
                        ? (
                        prev -
                        1 +
                        filteredImages.length
                    ) % filteredImages.length
                        : null
                )
            }
        }

        window.addEventListener("keydown", handleKey)

        return () => {
            window.removeEventListener("keydown", handleKey)
        }
    }, [activeIndex, filteredImages.length, setActiveIndex])

    const countryData = photos[country]

    /*
    =============================================================
    PAGE
    =============================================================
    */

    return (
        <main className="min-h-screen overflow-x-hidden bg-white">
            <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-24">

                {/* HEADER */}

                <div className="mb-8 md:mb-10">
                    <p className="mb-4 text-xs tracking-[0.3em] text-black/45">
                        PHOTOGÉNÉSQUE
                    </p>

                    <h1 className="text-4xl leading-tight sm:text-5xl">
                        {countryData.title}
                    </h1>

                    <p className="mt-4 text-xs uppercase tracking-[0.25em] text-black/35">
                        {countryData.region}
                    </p>
                </div>

                {/* FILTER */}

                <ArchiveFilterBar
                    region={region}
                    setRegion={setRegion}
                    regions={regions}
                    sort={sort}
                    setSort={setSort}
                    search={search}
                    setSearch={setSearch}
                />

                {/* LOADING */}

                {loading && (
                    <p className="text-black/40">
                        Loading archive...
                    </p>
                )}

                {/* EMPTY */}

                {!loading && filteredImages.length === 0 && (
                    <div className="py-24">
                        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-black/35">
                            Archive pending
                        </p>

                        <p className="text-2xl text-black/60">
                            This regional archive remains unpublished.
                        </p>
                    </div>
                )}

                {/* IMAGE GRID */}

                {!loading && filteredImages.length > 0 && (
                    <div className="columns-1 gap-5 sm:columns-2 sm:gap-6 md:gap-8 lg:columns-3">
                        {filteredImages.map((photo, index) => (
                            <button
                                type="button"
                                key={photo.key}
                                onClick={() => setActiveIndex(index)}
                                className="group mb-5 block w-full cursor-pointer break-inside-avoid text-left sm:mb-6 md:mb-8"
                                aria-label={`Open photo ${index + 1}`}
                            >
                                <div className="overflow-hidden bg-black/5">
                                    <img
                                        src={photo.url}
                                        alt={`${country} photograph ${index + 1}`}
                                        className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.015] group-hover:opacity-90"
                                        loading="lazy"
                                    />
                                </div>
                            </button>
                        ))}
                    </div>
                )}

                {/* AUTOMATIC LOAD MORE */}

                {!loading && hasMore && (
                    <div
                        ref={loadMoreRef}
                        className="h-px w-full"
                        aria-hidden="true"
                    />
                )}

                {loadingMore && (
                    <p className="py-6 text-center text-xs text-black/40">
                        Loading more images...
                    </p>
                )}

            </section>

            {/* LIGHTBOX */}

            {activeIndex !== null && filteredImages[activeIndex] && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-transparent px-4 backdrop-blur-[3px]"
                    onClick={() => setActiveIndex(null)}
                >
                    {/* CLOSE */}

                    <button
                        type="button"
                        className="absolute right-6 top-5 cursor-pointer text-3xl font-light text-[#8B7348] opacity-70 transition hover:opacity-100 md:right-10 md:top-8"
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveIndex(null)
                        }}
                        aria-label="Close lightbox"
                    >
                        ×
                    </button>

                    {/* COUNTRY */}

                    <div className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-[#8B7348] md:left-10 md:top-8">
                        {country}
                    </div>

                    {/* COUNTER */}

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.25em] text-[#8B7348]">
                        {activeIndex + 1} / {filteredImages.length}
                    </div>

                    {/* PREVIOUS */}

                    <button
                        type="button"
                        className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer text-4xl font-light text-[#8B7348] opacity-60 transition hover:opacity-100 md:left-12 md:text-5xl"
                        onClick={(e) => {
                            e.stopPropagation()

                            setActiveIndex(
                                (
                                    activeIndex -
                                    1 +
                                    filteredImages.length
                                ) % filteredImages.length
                            )
                        }}
                        aria-label="Previous photo"
                    >
                        ‹
                    </button>

                    {/* NEXT */}

                    <button
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-4xl font-light text-[#8B7348] opacity-60 transition hover:opacity-100 md:right-12 md:text-5xl"
                        onClick={(e) => {
                            e.stopPropagation()

                            setActiveIndex(
                                (activeIndex + 1) % filteredImages.length
                            )
                        }}
                        aria-label="Next photo"
                    >
                        ›
                    </button>

                    {/* IMAGE */}

                    <img
                        key={activeIndex}
                        src={filteredImages[activeIndex].url}
                        alt={`${country} photograph ${activeIndex + 1}`}
                        className="max-h-[82vh] max-w-[88vw] object-contain shadow-[0_20px_80px_rgba(0,0,0,0.35)] animate-fadeIn"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </main>
    )
}
