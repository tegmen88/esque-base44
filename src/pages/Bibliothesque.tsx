import { Link } from "react-router-dom"
import { editions } from "../ts/bibliothequeEditions"
import { useState } from "react"

export default function Bibliothesque() {

    const [region, setRegion] = useState("All")
    const [sort, setSort] = useState("newest")
    const [search, setSearch] = useState("")

    let filtered = editions.filter(e => {

        if (region !== "All" && e.region !== region) return false

        if (search && !e.title.toLowerCase().includes(search.toLowerCase()))
            return false

        return true

    })

    if (sort === "alphabetical") {
        filtered = [...filtered].sort((a,b) => a.title.localeCompare(b.title))
    }

    if (sort === "newest") {
        filtered = [...filtered].sort((a,b) => b.year - a.year)
    }

    if (sort === "oldest") {
        filtered = [...filtered].sort((a, b) => a.year - b.year)
    }

    if (sort === "alphabetical-desc") {
        filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title))
    }

    return (

        <section className="py-32 bg-white">

            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Bibliothésque
                </h1>


                {/* FILTER BAR */}

                <div className="flex flex-wrap gap-6 mb-16 text-sm">

                    <select
                        value={region}
                        onChange={e => setRegion(e.target.value)}
                        className="border px-3 py-1"
                    >
                        <option value="All">All regions</option>
                        <option value="Africa">Africa</option>
                        <option value="Americas">Americas</option>
                        <option value="Europe">Europe</option>
                        <option value="Asia">Asia</option>
                        <option value="Middle East">Middle East</option>
                    </select>

                    <select
                        value={sort}
                        onChange={e => setSort(e.target.value)}
                        className="border px-3 py-1"
                    >
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                        <option value="alphabetical">A–Z</option>
                        <option value="alphabetical-desc">Z–A</option>
                    </select>

                    <input
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="border px-3 py-1"
                    />

                </div>


                {/* GRID */}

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