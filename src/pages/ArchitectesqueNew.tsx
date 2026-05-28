import { Link } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"

import { architectProjects } from "../ts/architectProjects"
import RegionTabs from "../components/filters/RegionTabs"
import { getArchitectCities } from "../api/api"

export default function Architectesque() {
    const [city, setCity] = useState("All")
    const [cities, setCities] = useState<string[]>(["All"])

    const projects = useMemo(() => {
        return Object.entries(architectProjects)
    }, [])

    useEffect(() => {
        async function loadCities() {
            try {
                const result = await getArchitectCities()
                setCities(["All", ...result])
            } catch (error) {
                console.error(error)
            }
        }

        void loadCities()
    }, [])

    const filtered = projects.filter(([, project]: any) => {
        if (city === "All") return true
        return project.location.toLowerCase().includes(city.toLowerCase())
    })

    return (
        <section className="py-32">
            <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Architectésque
                </h1>

                <RegionTabs
                    activeRegion={city}
                    setActiveRegion={setCity}
                    regions={cities}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {filtered.map(([slug, project]: any) => (
                        <Link
                            key={slug}
                            to={`/architectesque/${slug}`}
                            className="group"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={project.hero}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <h2 className="architeqesque mt-4 font-serif text-xl">
                                {project.title}
                            </h2>

                            <p className="text-sm text-black/60">
                                {project.location}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}