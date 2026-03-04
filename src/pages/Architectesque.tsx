import { Link } from "react-router-dom"
import { architectProjects } from "../ts/architectProjects"

type Project = {
    title: string
    location: string
    hero: string
}

export default function Architectesque() {

    return (
        <section className="py-32 bg-white">

            <div className="max-w-6xl mx-auto px-6">

{/*                <h1 className="text-5xl font-serif mb-20">
                    Architectésque
                </h1>*/}

                <div className="grid md:grid-cols-2 gap-16">

                    {Object.entries(architectProjects).map(
                        ([slug, project]: [string, Project]) => (

                            <Link
                                key={slug}
                                to={`/architectesque/${slug}`}
                                className="group"
                            >

                                <div className="overflow-hidden aspect-4/3">
                                    <img
                                        src={project.hero}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>

                                <div className="mt-6">

                                    <h2 className="text-xl font-serif">
                                        {project.title}
                                    </h2>

                                    <p className="text-sm text-black/50">
                                        {project.location}
                                    </p>

                                </div>

                            </Link>

                        )
                    )}

                </div>

            </div>

        </section>
    )
}