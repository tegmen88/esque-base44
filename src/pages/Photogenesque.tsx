import { Link } from "react-router-dom"
import { photogenesqueCountries } from "../ts/photogenesqueCountriesNew"
import { useState } from "react"

import RegionTabs from "../components/filters/RegionTabs"

export default function Photogenesque() {
    const [region, setRegion] = useState("All")

    const regions = [
        "All",
        "Europe",
        "Asia",
        "Middle East",
        "Americas",
        "Africa",
    ]

    const filtered = photogenesqueCountries.filter((country) => {
        if (region === "All") return true
        return country.region === region
    })

    return (
        <section className="py-32">
            <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Photogénésque
                </h1>

                <RegionTabs
                    activeRegion={region}
                    setActiveRegion={setRegion}
                    regions={regions}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {filtered.map((country) => (
                        <Link
                            key={country.slug}
                            to={`/photogenesque/${country.slug}`}
                            className="group"
                        >
                            <div className="aspect-[3/4] overflow-hidden">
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