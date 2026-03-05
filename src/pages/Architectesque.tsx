import { Link } from "react-router-dom"
import { architectProjects } from "../ts/architectProjects"
import { useState } from "react"

export default function Architectesque() {

    const [city, setCity] = useState("All")

    const filtered = Object.values(architectProjects).filter((project: any) => {
        if (city === "All") return true
        return project.location.includes(city)
    })

    return (

        <section className="py-32">

            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-5xl font-serif mb-12">
                    Architectésque
                </h1>

                <div className="flex gap-6 mb-16 text-sm">

                    <button onClick={() => setCity("All")}>All</button>
                    <button onClick={() => setCity("Milano")}>Milano</button>
                    <button onClick={() => setCity("Berlin")}>Berlin</button>
                    <button onClick={() => setCity("Paris")}>Paris</button>
                    <button onClick={() => setCity("Tokyo")}>Tokyo</button>

                </div>

                <div className="grid md:grid-cols-2 gap-16">

                    {filtered.map((project: any) => (

                        <Link
                            key={project.title}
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

                            <h2 className="mt-4 font-serif text-xl">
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