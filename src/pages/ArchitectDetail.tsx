import { useParams } from "react-router-dom";
import { architectProjects } from "../ts/architectProjects";
import Button from "./others/buttons/Button.tsx";
import ShareButton from "./others/ShareButton.tsx";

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

            {/* TOP SECTION */}
            <div className="max-w-7xl mx-auto px-6 py-24">

                {/* HEADER GRID */}
                <div className="grid grid-cols-12 gap-8 items-start mb-20">

                    {/* LEFT */}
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

                    {/* RIGHT */}
                    <div className="col-span-12 md:col-span-5 md:col-start-8">

                        <p className="text-base leading-relaxed text-black/70 max-w-md">
                            {data.intro}
                        </p>

                    </div>

                </div>

                {/* IMAGE GRID */}
                <div className="grid grid-cols-12 gap-8">

                    {/* BIG IMAGE */}
                    <div className="col-span-12 md:col-span-9">

                        <img
                            src={data.hero || "https://via.placeholder.com/1200x800"}
                            alt={data.title}
                            className="w-full h-full object-cover"
                            style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                        />

                    </div>

                    {/* SIDE IMAGE */}
                    {data.sections[0]?.image && (
                        <div className="col-span-12 md:col-span-3">

                            <img
                                src={data.sections[0].image || "https://via.placeholder.com/600x800"}
                                className="w-full h-full object-cover"
                                style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                            />

                        </div>
                    )}

                </div>

            </div>

            {/* CONTENT */}
            <div className="max-w-6xl mx-auto px-6 pb-32">

                {data.sections.map((section: any, index: number) => {

                    if (section.type === "image-text") {
                        return (
                            <div key={index} className="grid md:grid-cols-12 gap-12 items-center mb-32">

                                <div className="md:col-span-6">
                                    <img
                                        src={section.image || "https://via.placeholder.com/800x600"}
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
                                    src={section.image || "https://via.placeholder.com/1200x800"}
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
                                        src={img || "https://via.placeholder.com/600x800"}
                                        style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                                    />
                                ))}

                                {section.caption && (
                                    <p className="col-span-2 text-sm text-black/50 mt-4">
                                        {section.caption}
                                    </p>
                                )}

                            </div>
                        );
                    }

                    if (section.type === "video") {
                        return (
                            <div key={index} className="mb-32">

                                {/*<div className="w-screen relative left-1/2 -mx-[50vw]">*/}
                                {/*<div className="max-w-360 mx-auto px-6">*/}
                                <div className="max-w-7xl mx-auto">
                                    <video
                                        src={section.url}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="w-full h-[70vh] object-cover"
                                    />
                                </div>

                                {section.caption && (
                                    <div className="max-w-8xl mx-auto px-1">
                                        <p className="text-sm text-black/50 mt-4">
                                            {section.caption}
                                        </p>
                                    </div>
                                )}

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


                    if (section.type === "arch-magazine") {
                        return (
                            <div key={index} className="mb-32 pt-10 border-t border-black/10">
                                <div className="max-w-3xl">
                                    <p className="text-xs tracking-[0.3em] text-black/50 mb-4">
                                        ARCHITECTÉSQUE MAGAZINE
                                    </p>

                                    <h2 className="text-3xl font-serif mb-4">
                                        Explore the magazine
                                    </h2>

                                    <p className="text-black/60 mb-6">
                                        Open the PDF magazine or download it to your device.
                                    </p>

                                    <a href={section.archUrl} target="_blank" rel="noreferrer">
                                        <Button>Open PDF</Button>
                                    </a>

                                        {/* SHARE */}
                                        <ShareButton
                                            title={data.title}
                                            text={data.intro}
                                        />

                                </div>
                            </div>
                        );
                    }

                    return null;
                })}

            </div>

        </article>
    );
}