import { useParams } from "react-router-dom";
import { architectProjects } from "../ts/architectProjects";
import { archPhotos } from "../ts/archPhotos";

import Button from "./buttons/ButtonNew.tsx";
import ShareButton from "./buttons/ShareButtonNew.tsx";
import ArchitectGallery from "./architectesque/ArchitectGallery.tsx";

export default function ArchitectDetail() {
    const { project } = useParams<{ project: string }>();

    if (!project) {
        return <div className="py-40 text-center">Project not found</div>;
    }

    const data = architectProjects[project as keyof typeof architectProjects];
    const galleryImages = archPhotos[project as keyof typeof archPhotos];

    if (!data) {
        return <div className="py-40 text-center">Project not found</div>;
    }

    return (
        <article className="bg-white overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 py-20 md:py-24">
                <div className="grid grid-cols-12 gap-y-10 md:gap-8 items-start mb-16 md:mb-20">
                    <div className="col-span-12 md:col-span-6">
                        <p className="text-xs tracking-[0.3em] mb-4 text-black/50">
                            ARCHITECTÉSQUE
                        </p>

                        <h1 className="text-4xl sm:text-5xl font-serif leading-tight">
                            {data.title}
                        </h1>

                        <p className="mt-6 text-black/60">
                            {data.location}
                        </p>
                    </div>

                    <div className="col-span-12 md:col-span-5 md:col-start-8">
                        <p className="text-base leading-relaxed text-black/70 max-w-md">
                            {data.intro}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6 md:gap-8">
                    <div className="col-span-12 md:col-span-9">
                        <img
                            src={data.hero || "https://via.placeholder.com/1200x800"}
                            alt={data.title}
                            className="w-full h-[46vh] sm:h-[56vh] md:h-[72vh] object-cover"
                            style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                        />
                    </div>

                    {data.sections[0]?.image && (
                        <div className="col-span-12 md:col-span-3">
                            <img
                                src={
                                    data.sections[0].image ||
                                    "https://via.placeholder.com/600x800"
                                }
                                alt={`${data.title} detail`}
                                className="w-full h-[36vh] sm:h-[44vh] md:h-[72vh] object-cover"
                                style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
                            />
                        </div>
                    )}
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-5 sm:px-6 pb-24 md:pb-32">
                {data.sections.map((section: any, index: number) => {
                    if (section.type === "image-text") {
                        return (
                            <div
                                key={index}
                                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center mb-20 md:mb-32"
                            >
                                <div className="md:col-span-6">
                                    <img
                                        src={
                                            section.image ||
                                            "https://via.placeholder.com/800x600"
                                        }
                                        alt={section.caption || data.title}
                                        className="w-full h-auto max-h-[70vh] object-cover"
                                        style={{
                                            boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                                        }}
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
                            <div key={index} className="mb-20 md:mb-32">
                                <img
                                    src={
                                        section.image ||
                                        "https://via.placeholder.com/1200x800"
                                    }
                                    alt={section.caption || data.title}
                                    className="w-full h-auto max-h-[80vh] object-cover"
                                    style={{
                                        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                                    }}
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
                            <div key={index} className="mb-20 md:mb-32">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
                                    {section.images.map((img: string, i: number) => (
                                        <img
                                            key={i}
                                            src={
                                                img ||
                                                "https://via.placeholder.com/600x800"
                                            }
                                            alt={`${data.title} image ${i + 1}`}
                                            className="w-full h-auto max-h-[75vh] object-cover"
                                            style={{
                                                boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                                            }}
                                        />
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

                    if (section.type === "video") {
                        return (
                            <div key={index} className="mb-20 md:mb-32">
                                <div className="max-w-7xl mx-auto">
                                    <video
                                        src={section.url}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        className="w-full h-[48vh] sm:h-[56vh] md:h-[70vh] object-cover"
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
                            <div key={index} className="text-center my-24 md:my-40">
                                <blockquote className="text-3xl md:text-4xl font-serif italic max-w-3xl mx-auto leading-tight">
                                    {section.text}
                                </blockquote>
                            </div>
                        );
                    }

                    if (section.type === "arch-magazine") {
                        return (
                            <div key={index}>
                                {galleryImages && (
                                    <ArchitectGallery images={galleryImages} />
                                )}

                                <div className="mb-20 md:mb-32 pt-10 border-t border-black/10">
                                    <div className="max-w-3xl">
                                        <p className="text-xs tracking-[0.3em] text-black/50 mb-4">
                                            RELATED EDITION
                                        </p>

                                        <h2 className="text-3xl font-serif mb-4">
                                            Continue in Bibliothésque
                                        </h2>

                                        <p className="text-black/60 mb-6 max-w-xl leading-relaxed">
                                            This architectural study continues as a full editorial edition
                                            inside the Bibliothésque archive, where photography, sequencing
                                            and written observations merge into a longer cinematic narrative.
                                        </p>

                                        <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                                            <a
                                                href={section.archUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <Button>Read Edition</Button>
                                            </a>

                                            <ShareButton
                                                title={data.title}
                                                text={data.intro}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    }

                    return null;
                })}

                {galleryImages &&
                    !data.sections.some((section: any) => section.type === "arch-magazine") && (
                        <ArchitectGallery images={galleryImages} />
                    )}
            </div>
        </article>
    );
}