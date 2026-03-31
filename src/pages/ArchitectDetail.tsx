import { useParams } from "react-router-dom";
import { architectProjects } from "../ts/architectProjects";

export default function ArchitectDetail() {

    const { project } = useParams<{ project: string }>();

    if (!project) return <div className="py-40 text-center">Project not found</div>;

    const data = architectProjects[project as keyof typeof architectProjects];

    if (!data) return <div className="py-40 text-center">Project not found</div>;

    return (
        <article className="bg-[#f8f6f2]">

            {/* HERO */}
            <div className="w-full h-[80vh]">
                <img
                    src={data.hero}
                    className="w-full h-full object-cover"
                    alt={data.title}
                />
            </div>

            {/* MAIN GRID */}
            <div className="max-w-7xl mx-auto px-6 py-32 grid grid-cols-12 gap-8">

                {/* LEFT INTRO */}
                <div className="col-span-12 md:col-span-6">

                    <h1 className="text-6xl font-serif mb-6">
                        {data.title}
                    </h1>

                    <p className="text-black/60 mb-12">
                        {data.location}
                    </p>

                    <p className="text-lg leading-relaxed max-w-md">
                        {data.intro}
                    </p>

                </div>

                {/* RIGHT TEXT BLOCK */}
                <div className="col-span-12 md:col-span-5 md:col-start-8">

                    <p className="text-lg leading-relaxed">
                        {data.sections[0]?.text}
                    </p>

                </div>

                {/* LARGE IMAGE */}
                {data.sections[1]?.image && (
                    <div className="col-span-12 mt-24">
                        <img src={data.sections[1].image} className="w-full" />
                    </div>
                )}

                {/* SIDE IMAGE + TEXT */}
                {data.sections[2] && (
                    <>
                        <div className="col-span-12 md:col-span-6 mt-24">
                            <img src={data.sections[2].image} />
                        </div>

                        <div className="col-span-12 md:col-span-4 md:col-start-8 flex items-center mt-24">
                            <p className="text-lg leading-relaxed">
                                {data.sections[2].text}
                            </p>
                        </div>
                    </>
                )}

                {/* QUOTE */}
                {data.sections.find(s => s.type === "quote") && (
                    <div className="col-span-12 text-center mt-40">

                        <blockquote className="text-4xl font-serif italic max-w-3xl mx-auto">
                            {data.sections.find(s => s.type === "quote")?.text}
                        </blockquote>

                    </div>
                )}

            </div>

        </article>
    );
}