
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

import RegionTabs from "../components/filters/RegionTabs"
import { getArchitectArticles } from "../api/api-architectesque"

type ArchitectArticle = {
    slug: string
    title: string
    subtitle: string
    city: string
    location: string
    hero: string
}

function formatCity(city: string) {
    return city
        .replace(/-/g, " ")
        .replace(/\b\w/g, char => char.toUpperCase())
}

export default function Architectesque() {
    const [city, setCity] = useState("All")
    const [cities, setCities] = useState<string[]>(["All"])
    const [projects, setProjects] = useState<ArchitectArticle[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        let active = true

        async function loadArticles() {
            try {
                const articles: ArchitectArticle[] =
                    await getArchitectArticles()

                if (!active) return

                setProjects(articles)

                const uniqueCities = [
                    ...new Set(
                        articles
                            .map(article => article.city)
                            .filter(Boolean)
                    ),
                ].sort()

                setCities([
                    "All",
                    ...uniqueCities.map(formatCity),
                ])
            } catch (err) {
                console.error("Could not load architecture articles:", err)

                if (active) {
                    setError(true)
                }
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        void loadArticles()

        return () => {
            active = false
        }
    }, [])

    const filtered = projects.filter(project => {
        if (city === "All") return true

        return formatCity(project.city) === city
    })

    return (
        <section className="py-32">
            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Architectésque
                </h1>

                {loading && (
                    <p>Loading architecture projects...</p>
                )}

                {error && (
                    <p>Could not load architecture projects.</p>
                )}

                {!loading && !error && (
                    <>
                        <RegionTabs
                            activeRegion={city}
                            setActiveRegion={setCity}
                            regions={cities}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                            {filtered.map(project => (
                                <Link
                                    key={project.slug}
                                    to={`/architectesque/${project.slug}`}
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
                    </>
                )}

            </div>
        </section>
    )
}
