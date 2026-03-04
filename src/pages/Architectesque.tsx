import { Link } from "react-router-dom";
import {architectProjects} from "../ts/architectProjects.ts";

export default function Architectesque() {
    return (
        <section className="py-32 bg-white">
            <div className="max-w-6xl mx-auto px-6">

                {/* Title */}
                <h1 className="text-5xl font-serif mb-20">
                    Architectésque
                </h1>

                {/* Grid */}
                <div className="grid md:grid-cols-2 gap-16">

                    {architectProjects.map((project) => (
                        <Link
                            key={project.slug}
                            to={`/architectesque/${project.slug}`}
                            className="group cursor-pointer"
                        >
                            <div
                                className={`overflow-hidden ${
                                    project.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                                }`}
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="mt-6">
                                <h2 className="text-xl font-serif">
                                    {project.title}
                                </h2>
                            </div>

                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
}