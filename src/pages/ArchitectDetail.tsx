import { useParams } from "react-router-dom";
import { architectProjects } from "../ts/architectProjects";

export default function ArchitectDetail() {

    const { project } = useParams<{ project: string }>();

    if (!project) {
        return <div className="py-40 text-center">Project not found</div>;
    }

    const data =
        architectProjects[project as keyof typeof architectProjects];

    if (!data) {
        return <div className="py-40 text-center">Project not found</div>;
    }

    return (
        <article className="bg-white">

            {/* HERO */}
            <div className="w-full h-[70vh]">
                <img
                    src={data.hero}
                    className="w-full h-full object-cover"
                    alt={data.title}
                />
            </div>

            <div className="max-w-5xl mx-auto px-6 py-24">

                {/* Title */}
                <h1 className="text-5xl font-serif mb-4">
                    {data.title}
                </h1>

                {/* Location */}
                <p className="text-black/60 mb-12">
                    {data.location}
                </p>

                {/* Intro */}
                <p className="text-lg leading-relaxed mb-24">
                    {data.intro}
                </p>

                {/* Sections */}
                {data.sections.map((section: any, index: number) => {

                    if (section.type === "image-text") {
                        return (
                            <div key={index} className="grid md:grid-cols-2 gap-16 items-center mb-24">

                                <img
                                    src={section.image}
                                    className="w-full"
                                />

                                <p className="text-lg leading-relaxed">
                                    {section.text}
                                </p>

                            </div>
                        );
                    }

                    if (section.type === "full-image") {
                        return (
                            <div key={index} className="mb-24">

                                <img
                                    src={section.image}
                                    className="w-full"
                                />

                                {section.caption && (
                                    <p className="text-sm text-black/50 mt-4">
                                        {section.caption}
                                    </p>
                                )}

                            </div>
                        );
                    }

                    if (section.type === "two-images") {
                        return (
                            <div key={index} className="mb-24">

                                <div className="grid md:grid-cols-2 gap-8">
                                    {section.images.map((img: string, i: number) => (
                                        <img key={i} src={img} />
                                    ))}
                                </div>

                                {section.caption && (
                                    <p className="text-sm text-black/50 mt-4">
                                        {section.caption}
                                    </p>
                                )}

                            </div>
                        );
                    }

                    if (section.type === "quote") {
                        return (
                            <div key={index} className="mb-24 text-center">

                                <blockquote className="text-3xl font-serif italic">
                                    {section.text}
                                </blockquote>

                            </div>
                        );
                    }

                })}

            </div>

        </article>
    );
}