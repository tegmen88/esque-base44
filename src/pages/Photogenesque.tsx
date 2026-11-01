
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import { photogenesqueCountries } from "../ts/photogenesqueCountriesNew"
import RegionTabs from "../components/filters/RegionTabs"

const API_BASE = import.meta.env.VITE_PHOTOGENESE_COUNTRIES_API_URL

type CountryFromAPI = {
    name: string
    slug: string
    region: string
}

type CountriesResponse = {
    countries: CountryFromAPI[]
    regions: string[]
}

export default function Photogenesque() {
    const [region, setRegion] = useState("All")
    const [regions, setRegions] = useState<string[]>(["All"])
    const [countryRegions, setCountryRegions] = useState<
        Record<string, string>
    >({})

    useEffect(() => {
        const controller = new AbortController()

        async function loadRegions() {
            try {
                const response = await fetch(
                    `${API_BASE}/photogenesque/countries`,
                    { signal: controller.signal }
                )

                if (!response.ok) {
                    throw new Error("Could not load countries")
                }

                const data: CountriesResponse = await response.json()

                setRegions(data.regions)

                const mapping: Record<string, string> = {}

                for (const country of data.countries) {
                    mapping[country.slug] = country.region
                }

                setCountryRegions(mapping)
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error(
                        "Failed to load Photogénésque regions:",
                        error
                    )
                }
            }
        }

        loadRegions()

        return () => controller.abort()
    }, [])

    const filtered = photogenesqueCountries.filter((country) => {
        if (region === "All") return true

        return countryRegions[country.slug] === region
    })

    return (
        <section className="py-32">
            <div className="mx-auto max-w-6xl px-6">
                <h1 className="mb-12 font-serif text-3xl sm:text-4xl md:text-5xl">
                    Photogénésque
                </h1>

                <RegionTabs
                    activeRegion={region}
                    setActiveRegion={setRegion}
                    regions={regions}
                />

                <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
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
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
