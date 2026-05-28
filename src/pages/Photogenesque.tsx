import { Link } from "react-router-dom"
import { photogenesqueCountries } from "../ts/photogenesqueCountriesNew.ts"
import { useState } from "react"

export default function Photogenesque() {

    const [region, setRegion] = useState("All")

    const filtered = photogenesqueCountries.filter(country => {
        if (region === "All") return true
        return country.region === region
    })

    return (

        <section className="py-32">

            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Photogénésque
                </h1>

                {/* FILTER */}

{/*                <div className="flex flex-wrap gap-3 md:gap-6 mb-10 md:mb-16 text-xs md:text-sm">

                    <button onClick={() => setRegion("All")}>All</button>
                    <button onClick={() => setRegion("Europe")}>Europe</button>
                    <button onClick={() => setRegion("Asia")}>Asia</button>
                    <button onClick={() => setRegion("Middle East")}>Middle East</button>

                </div>*/}

                <div className="flex flex-wrap gap-3 md:gap-6 mb-10 md:mb-16 text-xs md:text-sm">

                    <button
                        onClick={() => setRegion("All")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            region === "All"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        All
                    </button>

                    <button
                        onClick={() => setRegion("Europe")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            region === "Europe"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Europe
                    </button>

                    <button
                        onClick={() => setRegion("Asia")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            region === "Asia"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Asia
                    </button>

                    <button
                        onClick={() => setRegion("Middle East")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            region === "Middle East"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Middle East
                    </button>

                    <button
                        onClick={() => setRegion("Americas")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            region === "Americas"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Americas
                    </button>

                </div>


                {/* GRID */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {filtered.map(country => (

                        <Link
                            key={country.slug}
                            to={`/photogenesque/${country.slug}`}
                            className="group"
                        >

                            <div className="aspect-3/4 overflow-hidden">

                                <img
                                    src={country.cover}
                                    alt={country.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                            </div>

                            <h2 className="cards mt-4 text-lg">
                                {country.name}
                            </h2>

                        </Link>

                    ))}

                </div>

            </div>

        </section>

    )

}