import { Link } from "react-router-dom"
import { editions } from "../ts/bibliothequeEditions"
import { useMemo, useState } from "react"

import RegionTabs from "../components/filters/RegionTabs"
import ArchiveFilterBar from "../components/filters/ArchiveFilterBar"

export default function Bibliothesque() {
    const [region, setRegion] = useState("All")
    const [sort, setSort] = useState("newest")
    const [search, setSearch] = useState("")

    const regions = useMemo(() => {
        return ["All", ...new Set(editions.map((e) => e.region))]
    }, [])

    let filtered = editions.filter((e) => {
        if (region !== "All" && e.region !== region) return false

        if (
            search &&
            !e.title.toLowerCase().includes(search.toLowerCase()) &&
            !e.description.toLowerCase().includes(search.toLowerCase())
        ) {
            return false
        }

        return true
    })

    if (sort === "alphabetical") {
        filtered = [...filtered].sort((a, b) =>
            a.title.localeCompare(b.title)
        )
    }

    if (sort === "newest") {
        filtered = [...filtered].sort((a, b) => b.year - a.year)
    }

    if (sort === "oldest") {
        filtered = [...filtered].sort((a, b) => a.year - b.year)
    }

    if (sort === "alphabetical-desc") {
        filtered = [...filtered].sort((a, b) =>
            b.title.localeCompare(a.title)
        )
    }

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
                    regions={[]}
                    sort={sort}
                    setSort={setSort}
                    search={search}
                    setSearch={setSearch}
                />

                <div className="grid md:grid-cols-3 gap-12">
                    {filtered.map((edition) => (
                        <Link
                            key={edition.slug}
                            to={`/bibliothesque/${edition.slug}`}
                            className="group"
                        >
                            <div className="overflow-hidden aspect-[3/4]">
                                <img
                                    src={edition.cover}
                                    alt={edition.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <h2 className="cards mt-4 font-serif text-lg">
                                {edition.title}
                            </h2>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}