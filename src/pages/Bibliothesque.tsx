
import { Link } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"

import { getEditions } from "../api/api-edition"
import type { Edition } from "../api/api-edition"

import RegionTabs from "../components/filters/RegionTabs"
import ArchiveFilterBar from "../components/filters/ArchiveFilterBar"

export default function Bibliothesque() {
    const [editions, setEditions] = useState<Edition[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const [region, setRegion] = useState("All")
    const [sort, setSort] = useState("newest")
    const [search, setSearch] = useState("")

    useEffect(() => {
        let active = true

        async function loadEditions() {
            try {
                const data = await getEditions()

                if (active) {
                    setEditions(data)
                    setError(null)
                }
            } catch (err) {
                console.error("Bibliothésque:", err)

                if (active) {
                    setError("Could not load editions.")
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        loadEditions()

        return () => {
            active = false
        }
    }, [])

    const regions = useMemo(() => {
        return [
            "All",
            ...new Set(editions.map((e) => e.region)),
        ]
    }, [editions])

    const filtered = useMemo(() => {
        const result = editions.filter((e) => {
            if (region !== "All" && e.region !== region) {
                return false
            }

            if (
                search &&
                !e.title.toLowerCase().includes(search.toLowerCase()) &&
                !e.description.toLowerCase().includes(search.toLowerCase())
            ) {
                return false
            }

            return true
        })

        switch (sort) {
            case "alphabetical":
                return result.sort((a, b) =>
                    a.title.localeCompare(b.title)
                )

            case "alphabetical-desc":
                return result.sort((a, b) =>
                    b.title.localeCompare(a.title)
                )

            case "oldest":
                return result.sort((a, b) => a.year - b.year)

            case "newest":
            default:
                return result.sort((a, b) => b.year - a.year)
        }
    }, [editions, region, sort, search])

    return (
        <section className="py-32 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Bibliothésque
                </h1>

                <RegionTabs
                    activeRegion={region}
                    setActiveRegion={setRegion}
                    regions={regions}
                />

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
                    <p className="text-sm text-gray-500 py-12">
                        Loading editions…
                    </p>
                )}

                {error && (
                    <p className="text-sm text-red-600 py-12">
                        {error}
                    </p>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <p className="text-sm text-gray-500 py-12">
                        {editions.length === 0
                            ? "No editions published yet."
                            : "No editions match your filters."}
                    </p>
                )}

                {!loading && !error && (
                    <div className="grid md:grid-cols-3 gap-12">
                        {filtered.map((edition) => (
                            <Link
                                key={edition.slug}
                                to={`/bibliothesque/${edition.slug}`}
                                className="group"
                            >
                                <div className="overflow-hidden aspect-[3/4] bg-neutral-100">
                                    {"cover" in edition &&
                                    typeof edition.cover === "string" ? (
                                        <img
                                            src={edition.cover}
                                            alt={edition.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center p-8">
                                            <span className="font-serif text-2xl text-center text-neutral-500">
                                                {edition.title}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <h2 className="cards mt-4 font-serif text-lg">
                                    {edition.title}
                                </h2>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}
