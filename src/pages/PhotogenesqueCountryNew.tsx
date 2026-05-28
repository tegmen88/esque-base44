import { useParams } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"
import ArchiveFilterBar from "../components/filters/ArchiveFilterBar.tsx"
import {
    getCountryImages,
    getCountryRegions,
    type GalleryImage,
} from "../api/photogenesqueApi"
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

    if (!country || !(country in photos)) {
        return (
            <section className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="text-center">
                    <p className="text-xs tracking-[0.3em] text-black/40 mb-4">
                        PHOTOGÉNÉSQUE
                    </p>

                    <h1 className="text-4xl font-serif">
                        Not found
                    </h1>
                </div>
            </section>
        )
    }

    const countryData = photos[country]

    useEffect(() => {
        async function loadRegions() {
            try {
                const result = await getCountryRegions(country!)
                setRegions(result)
            } catch (error) {
                console.error(error)
                setRegions([])
            }
        }

        void loadRegions()
    }, [country])

    useEffect(() => {
        async function loadImages() {
            setLoading(true)

            try {
                const result = await getCountryImages(country!, region)
                setImages(result)
            } catch (error) {
                console.error(error)
                setImages([])
            } finally {
                setLoading(false)
            }
        }

        void loadImages()
    }, [country, region])

    const filteredImages = useMemo(() => {
        let result = [...images]

        if (search) {
            result = result.filter((img) =>
                img.key.toLowerCase().includes(search.toLowerCase())
            )
        }

        if (sort === "alphabetical") {
            result.sort((a, b) => a.key.localeCompare(b.key))
        }

        if (sort === "alphabetical-desc") {
            result.sort((a, b) => b.key.localeCompare(a.key))
        }

        if (sort === "newest") {
            result.sort((a, b) =>
                new Date(b.lastModified ?? 0).getTime() -
                new Date(a.lastModified ?? 0).getTime()
            )
        }

        if (sort === "oldest") {
            result.sort((a, b) =>
                new Date(a.lastModified ?? 0).getTime() -
                new Date(b.lastModified ?? 0).getTime()
            )
        }

        return result
    }, [images, search, sort])

    useEffect(() => {
        document.body.style.overflow = activeIndex !== null ? "hidden" : "auto"

        return () => {
            document.body.style.overflow = "auto"
        }
    }, [activeIndex])

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (activeIndex === null || filteredImages.length === 0) return

            if (e.key === "Escape") {
                setActiveIndex(null)
            }

            if (e.key === "ArrowRight") {
                setActiveIndex((prev) =>
                    prev !== null ? (prev + 1) % filteredImages.length : null
                )
            }

            if (e.key === "ArrowLeft") {
                setActiveIndex((prev) =>
                    prev !== null
                        ? (prev - 1 + filteredImages.length) % filteredImages.length
                        : null
                )
            }
        }

        window.addEventListener("keydown", handleKey)

        return () => window.removeEventListener("keydown", handleKey)
    }, [activeIndex, filteredImages.length])

    return (
        <main className="bg-white min-h-screen overflow-x-hidden">
            <section className="max-w-6xl mx-auto px-5 sm:px-6 py-20 md:py-24">
                <div className="mb-8 md:mb-10">
                    <p className="text-xs tracking-[0.3em] text-black/45 mb-4">
                        PHOTOGÉNÉSQUE
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-serif leading-tight">
                        {countryData.title}
                    </h1>

                    <p className="mt-4 text-xs tracking-[0.25em] uppercase text-black/35">
                        {countryData.region}
                    </p>
                </div>

                <ArchiveFilterBar
                    region={region}
                    setRegion={setRegion}
                    regions={regions}
                    sort={sort}
                    setSort={setSort}
                    search={search}
                    setSearch={setSearch}
                />

                {loading && (
                    <p className="font-serif text-black/40">
                        Loading archive...
                    </p>
                )}

                {!loading && filteredImages.length === 0 && (
                    <div className="py-24">
                        <p className="text-xs tracking-[0.3em] text-black/35 uppercase mb-4">
                            Archive pending
                        </p>

                        <p className="font-serif text-2xl text-black/60">
                            This regional archive remains unpublished.
                        </p>
                    </div>
                )}

                {!loading && filteredImages.length > 0 && (
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 md:gap-8">
                        {filteredImages.map((photo, index) => (
                            <button
                                type="button"
                                key={photo.key}
                                onClick={() => setActiveIndex(index)}
                                className="group mb-5 sm:mb-6 md:mb-8 block w-full break-inside-avoid text-left"
                                aria-label={`Open photo ${index + 1}`}
                            >
                                <div className="overflow-hidden bg-black/5 cursor-pointer">
                                    <img
                                        src={photo.url}
                                        alt={`${country} photograph ${index + 1}`}
                                        className="w-full h-auto transition duration-700 ease-out group-hover:scale-[1.015] group-hover:opacity-90"
                                        loading="lazy"
                                    />
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </section>

            {activeIndex !== null && filteredImages[activeIndex] && (
                <div
                    className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 px-4"
                    onClick={() => setActiveIndex(null)}
                >
                    <button
                        type="button"
                        className="absolute top-5 right-6 md:top-8 md:right-10 text-white text-3xl font-light opacity-70 hover:opacity-100 transition cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveIndex(null)
                        }}
                        aria-label="Close lightbox"
                    >
                        ×
                    </button>

                    <div className="absolute top-6 left-6 md:top-8 md:left-10 text-white/60 text-xs tracking-[0.3em] uppercase">
                        {country}
                    </div>

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.25em]">
                        {activeIndex + 1} / {filteredImages.length}
                    </div>

                    <button
                        type="button"
                        className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white text-4xl md:text-5xl font-light opacity-60 hover:opacity-100 transition cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveIndex(
                                (activeIndex - 1 + filteredImages.length) %
                                filteredImages.length
                            )
                        }}
                        aria-label="Previous photo"
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white text-4xl md:text-5xl font-light opacity-60 hover:opacity-100 transition cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveIndex((activeIndex + 1) % filteredImages.length)
                        }}
                        aria-label="Next photo"
                    >
                        ›
                    </button>

                    <img
                        key={activeIndex}
                        src={filteredImages[activeIndex].url}
                        alt={`${country} photograph ${activeIndex + 1}`}
                        className="max-h-[82vh] max-w-[88vw] object-contain animate-fadeIn shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </main>
    )
}