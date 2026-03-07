import { Link } from "react-router-dom"
import { architectProjects } from "../ts/architectProjects"
import { useState } from "react"

export default function Architectesque() {

    const [city, setCity] = useState("All")

    const projects = Object.entries(architectProjects)

    const filtered = projects.filter(([, project]: any) => {
        if (city === "All") return true
        return project.location.includes(city)
    })

    return (

        <section className="py-32">

            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12">
                    Architectésque
                </h1>

{/*                <div className="flex flex-wrap gap-3 md:gap-6 mb-10 md:mb-16 text-xs md:text-sm">

                    <button onClick={() => setCity("All")}>All</button>
                    <button onClick={() => setCity("Milano")}>Milano</button>
                    <button onClick={() => setCity("Berlin")}>Berlin</button>
                    <button onClick={() => setCity("Paris")}>Paris</button>
                    <button onClick={() => setCity("Tokyo")}>Tokyo</button>

                </div>*/}

                <div className="flex flex-wrap gap-3 md:gap-6 mb-10 md:mb-16 text-xs md:text-sm">

                    <button
                        onClick={() => setCity("All")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            city === "All"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        All
                    </button>

                    <button
                        onClick={() => setCity("Milan")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            city === "Milan"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Milano
                    </button>

                    <button
                        onClick={() => setCity("Berlin")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            city === "Berlin"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Berlin
                    </button>

                    <button
                        onClick={() => setCity("Paris")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            city === "Paris"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Paris
                    </button>

                    <button
                        onClick={() => setCity("Tokyo")}
                        className={`px-2 py-1 md:px-3 md:py-1 transition ${
                            city === "Tokyo"
                                ? "border-b border-black"
                                : "opacity-50 hover:opacity-100"
                        }`}
                    >
                        Tokyo
                    </button>

                </div>

                <div className="grid md:grid-cols-2 gap-16">

                    {filtered.map(([slug, project]: any) => (

                        <Link
                            key={project.title}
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