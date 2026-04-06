import { useParams } from "react-router-dom";
import { architectProjects } from "../../ts/architectProjects.ts";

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

            {/* TOP SECTION (AMAN STYLE) */}
            <div className="max-w-7xl mx-auto px-6 py-24">

                {/* HEADER GRID */}
                <div className="grid grid-cols-12 gap-8 items-start mb-20">

                    {/* LEFT TITLE */}
                    <div className="col-span-12 md:col-span-6">

                        <p className="text-xs tracking-[0.3em] mb-4 text-black/50">
                            ARCHITECTÉSQUE
                        </p>

                        <h1 className="text-5xl font-serif">
                            {data.title}
                        </h1>

                        <p className="mt-6 text-black/60">
                            {data.location}
                        </p>

                    </div>

                    {/* RIGHT INTRO */}
                    <div className="col-span-12 md:col-span-5 md:col-start-8">

                        <p className="text-base leading-relaxed text-black/70">
                            {data.intro}
                        </p>

                    </div>

                </div>

                {/* IMAGE GRID */}
                <div className="grid grid-cols-12 gap-8">

                    {/* LARGE IMAGE */}
                    <div className="col-span-12 md:col-span-8">

                        <img
                            src={data.hero}
                            alt={data.title}
                            className="w-full h-full object-cover"
                            style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                        />

                    </div>

                    {/* SIDE IMAGE */}
                    {data.sections[0]?.image && (
                        <div className="col-span-12 md:col-span-4">

                            <img
                                src={data.sections[0].image}
                                className="w-full h-full object-cover"
                                style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                            />

                        </div>
                    )}

                </div>

            </div>

            {/* EDITORIAL FLOW */}
            <div className="max-w-6xl mx-auto px-6 pb-32">

                {data.sections.map((section: any, index: number) => {

                    if (section.type === "image-text") {
                        return (
                            <div key={index} className="grid md:grid-cols-12 gap-12 items-center mb-32">

                                <div className="md:col-span-6">
                                    <img
                                        src={section.image}
                                        className="w-full"
                                        style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                                    />
                                </div>

                                <div className="md:col-span-4 md:col-start-8">
                                    <p className="text-lg leading-relaxed">
                                        {section.text}
                                    </p>
                                </div>

                            </div>
                        );
                    }

                    if (section.type === "full-image") {
                        return (
                            <div key={index} className="mb-32">

                                <img
                                    src={section.image}
                                    className="w-full"
                                    style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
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
                            <div key={index} className="mb-32 grid md:grid-cols-2 gap-8">

                                {section.images.map((img: string, i: number) => (
                                    <img
                                        key={i}
                                        src={img}
                                        style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                                    />
                                ))}

                            </div>
                        );
                    }

                    if (section.type === "quote") {
                        return (
                            <div key={index} className="text-center my-40">

                                <blockquote className="text-4xl font-serif italic max-w-3xl mx-auto">
                                    {section.text}
                                </blockquote>

                            </div>
                        );
                    }

                    return null;
                })}

            </div>

        </article>
    );
}