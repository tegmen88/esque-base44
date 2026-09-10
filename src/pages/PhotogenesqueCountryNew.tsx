import { useParams } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"

import ArchiveFilterBar from "../components/filters/ArchiveFilterBar.tsx"

import {
    getCountryImages,
    getCountryRegions,
    type GalleryImage,
} from "../api/api"

import { photos } from "../ts/photosNew.ts"
import type { Country } from "../ts/photosNew.ts"


export default function PhotogenesqueCountry() {
    const { country } = useParams<{ country: Country }>()

    const [activeIndex, setActiveIndex] = useState<number | null>(null)
    const [region, setRegion] = useState("All")
    const [regions, setRegions] = useState<string[]>([])
    const [images, setImages] = useState<GalleryImage[]>([])
    const [sort, setSort] = useState("newest")
    const [search, setSearch] = useState("")
    const [loading, setLoading] = useState(true)


    const validCountry: Country | null =
        country && country in photos
            ? country
            : null


    /* ============================================================= */
    /* LOAD REGIONS */
    /* ============================================================= */

    useEffect(() => {
        if (!validCountry) {
            setRegions([])
            return
        }

        const currentCountry: Country = validCountry

        async function loadRegions() {
            try {
                const result = await getCountryRegions(currentCountry)
                setRegions(result)
            } catch (error) {
                console.error(error)
                setRegions([])
            }
        }

        void loadRegions()
    }, [validCountry])


    /* ============================================================= */
    /* LOAD IMAGES */
    /* ============================================================= */

    useEffect(() => {
        if (!validCountry) {
            setImages([])
            setLoading(false)
            return
        }

        const currentCountry: Country = validCountry

        async function loadImages() {
            setLoading(true)

            try {
                const result = await getCountryImages(
                    currentCountry,
                    region
                )

                setImages(result)
            } catch (error) {
                console.error(error)
                setImages([])
            } finally {
                setLoading(false)
            }
        }

        void loadImages()
    }, [validCountry, region])


    /* ============================================================= */
    /* FILTER + SORT */
    /* ============================================================= */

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
                    new Date(
                        b.lastModified ?? 0
                    ).getTime() -
                    new Date(
                        a.lastModified ?? 0
                    ).getTime()
            )
        }

        if (sort === "oldest") {
            result.sort(
                (a, b) =>
                    new Date(
                        a.lastModified ?? 0
                    ).getTime() -
                    new Date(
                        b.lastModified ?? 0
                    ).getTime()
            )
        }

        return result
    }, [images, search, sort])


    /* ============================================================= */
    /* LOCK BODY WHEN LIGHTBOX IS OPEN */
    /* ============================================================= */

    useEffect(() => {
        document.body.style.overflow =
            activeIndex !== null
                ? "hidden"
                : "auto"

        return () => {
            document.body.style.overflow = "auto"
        }
    }, [activeIndex])


    /* ============================================================= */
    /* KEYBOARD NAVIGATION */
    /* ============================================================= */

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
                        ) %
                        filteredImages.length
                        : null
                )
            }
        }

        window.addEventListener("keydown", handleKey)

        return () => {
            window.removeEventListener("keydown", handleKey)
        }
    }, [activeIndex, filteredImages.length])


    /* ============================================================= */
    /* NOT FOUND */
    /* ============================================================= */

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


    const countryData = photos[validCountry]


    /* ============================================================= */
    /* PAGE */
    /* ============================================================= */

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
                                onClick={() =>
                                    setActiveIndex(index)
                                }
                                className="group mb-5 block w-full cursor-pointer break-inside-avoid text-left sm:mb-6 md:mb-8"
                                aria-label={`Open photo ${index + 1}`}
                            >
                                <div className="overflow-hidden bg-black/5">
                                    <img
                                        src={photo.url}
                                        alt={`${validCountry} photograph ${index + 1}`}
                                        className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.015] group-hover:opacity-90"
                                        loading="lazy"
                                    />
                                </div>
                            </button>
                        ))}

                    </div>
                )}

            </section>


            {/* ===================================================== */}
            {/* LIGHTBOX */}
            {/* ===================================================== */}

            {activeIndex !== null && filteredImages[activeIndex] && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 backdrop-blur-md"
                    onClick={() =>
                        setActiveIndex(null)
                    }
                >

                    {/* CLOSE */}

                    <button
                        type="button"
                        className="absolute right-6 top-5 cursor-pointer text-3xl font-light text-white opacity-70 transition hover:opacity-100 md:right-10 md:top-8"
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveIndex(null)
                        }}
                        aria-label="Close lightbox"
                    >
                        ×
                    </button>


                    {/* COUNTRY */}

                    <div className="absolute left-6 top-6 text-xs uppercase tracking-[0.3em] text-white/60 md:left-10 md:top-8">
                        {validCountry}
                    </div>


                    {/* COUNTER */}

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs tracking-[0.25em] text-white/60">
                        {activeIndex + 1} / {filteredImages.length}
                    </div>


                    {/* PREVIOUS */}

                    <button
                        type="button"
                        className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer text-4xl font-light text-white opacity-60 transition hover:opacity-100 md:left-12 md:text-5xl"
                        onClick={(e) => {
                            e.stopPropagation()

                            setActiveIndex(
                                (
                                    activeIndex -
                                    1 +
                                    filteredImages.length
                                ) %
                                filteredImages.length
                            )
                        }}
                        aria-label="Previous photo"
                    >
                        ‹
                    </button>


                    {/* NEXT */}

                    <button
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-4xl font-light text-white opacity-60 transition hover:opacity-100 md:right-12 md:text-5xl"
                        onClick={(e) => {
                            e.stopPropagation()

                            setActiveIndex(
                                (
                                    activeIndex +
                                    1
                                ) %
                                filteredImages.length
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
                        alt={`${validCountry} photograph ${activeIndex + 1}`}
                        className="max-h-[82vh] max-w-[88vw] object-contain shadow-[0_20px_80px_rgba(0,0,0,0.35)] animate-fadeIn"
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    />

                </div>
            )}

        </main>
    )
}