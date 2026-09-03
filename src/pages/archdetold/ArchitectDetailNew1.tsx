import { useParams } from "react-router-dom"
import { architectProjects } from "../../ts/architectProjects.ts"

import Button from "../buttons/ButtonNew.tsx"
import ShareButton from "../buttons/ShareButtonNew.tsx"
import ArchitectGallery from "../architectesque/ArchitectGallery.tsx"

export default function ArchitectDetail() {
    const { project } = useParams<{ project: string }>()

    if (!project) {
        return <div className="py-40 text-center">Project not found</div>
    }

    const data = architectProjects[
        project as keyof typeof architectProjects
        ] as any

    if (!data) {
        return <div className="py-40 text-center">Project not found</div>
    }

    const imageTextSection = data.sections?.find(
        (section: any) => section.type === "image-text"
    )

    const fullImageSection = data.sections?.find(
        (section: any) => section.type === "full-image"
    )

    const twoImagesSection = data.sections?.find(
        (section: any) => section.type === "two-images"
    )

    const videoSection = data.sections?.find(
        (section: any) => section.type === "video"
    )

    const quoteSection = data.sections?.find(
        (section: any) => section.type === "quote"
    )

    const magazineSection = data.sections?.find(
        (section: any) => section.type === "arch-magazine"
    )

    return (
        <article className="min-h-screen bg-[#f7f5f0] text-[#171713]">

            {/* ============================= */}
            {/* HEADER AREA */}
            {/* ============================= */}

            <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 md:pt-14">

                {/* Breadcrumb */}
                <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-black/45 mb-8">
                    <span>Home</span>
                    <span>›</span>
                    <span>Architecture</span>
                    <span>›</span>
                    <span>{data.city}</span>
                    <span>›</span>
                    <span className="text-black/70">
                        {data.title}
                    </span>
                </div>

                {/* Title */}
                <div className="mb-8">
                    <h1 className="font-serif text-[clamp(2.7rem,5vw,5.5rem)] leading-[0.98] tracking-[-0.035em] max-w-5xl">
                        {data.title}
                    </h1>

                    {data.subtitle && (
                        <p className="mt-5 text-lg md:text-xl text-black/65">
                            {data.subtitle}
                        </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 text-sm text-black/55">
                        <span>⌖ {data.location}</span>
                        <span className="text-black/20">•</span>
                        <span>▣ {data.year}</span>
                        <span className="text-black/20">•</span>
                        <span>▱ Architecture Guide</span>
                    </div>
                </div>

                {/* ============================= */}
                {/* MAIN HERO GRID */}
                {/* ============================= */}

                <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_310px] gap-8">

                    <div>
                        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2.15fr)_minmax(230px,.75fr)] gap-2">

                            {/* Hero */}
                            <div className="overflow-hidden rounded-[8px] bg-black/5">
                                <img
                                    src={
                                        data.hero ||
                                        "https://via.placeholder.com/1200x850"
                                    }
                                    alt={data.title}
                                    className="w-full h-[52vh] md:h-[68vh] lg:h-[620px] object-cover"
                                />
                            </div>

                            {/* Right image stack */}
                            <div className="grid grid-rows-2 gap-2">

                                <div className="overflow-hidden rounded-[8px] bg-black/5">
                                    <img
                                        src={
                                            imageTextSection?.image ||
                                            data.hero ||
                                            "https://via.placeholder.com/700x500"
                                        }
                                        alt={`${data.title} detail`}
                                        className="w-full h-full min-h-[250px] object-cover"
                                    />
                                </div>

                                <div className="overflow-hidden rounded-[8px] bg-[#e7e1d5] relative">
                                    {data.mapImage ? (
                                        <img
                                            src={data.mapImage}
                                            alt={`${data.title} map`}
                                            className="w-full h-full min-h-[250px] object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full min-h-[250px] flex flex-col items-center justify-center text-center px-8">
                                            <span className="text-4xl mb-4">
                                                ⌖
                                            </span>

                                            <span className="font-serif text-2xl">
                                                {data.city}
                                            </span>

                                            <span className="text-sm text-black/50 mt-2">
                                                {data.location}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Intro */}
                        <p className="mt-8 max-w-4xl text-[17px] md:text-[18px] leading-[1.75] text-black/75">
                            {data.intro}
                        </p>
                    </div>

                    {/* ============================= */}
                    {/* INFORMATION SIDEBAR */}
                    {/* ============================= */}

                    <aside className="xl:border-l xl:border-black/10 xl:pl-9">

                        <InfoBlock
                            label="Period"
                            value={data.period || data.year}
                        />

                        <InfoBlock
                            label="Styles"
                            value={
                                data.styles ||
                                "Architecture, urban form and local tradition"
                            }
                        />

                        <InfoBlock
                            label="City"
                            value={data.location}
                        />

                        <InfoBlock
                            label="Typical materials"
                            value={
                                data.materials ||
                                "Stone, plaster, wood and local materials"
                            }
                        />

                        {data.bestTime && (
                            <InfoBlock
                                label="Best time to visit"
                                value={data.bestTime}
                            />
                        )}

                        <div className="mt-8 rounded-[8px] bg-[#efede7] p-6 md:p-7">
                            <h3 className="font-semibold text-lg mb-4">
                                Architecture notes
                            </h3>

                            <p className="text-sm leading-7 text-black/65">
                                {data.architectureNotes || data.intro}
                            </p>
                        </div>

                    </aside>
                </div>
            </div>

            {/* ============================= */}
            {/* ARTICLE CARDS */}
            {/* ============================= */}

            <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {/* IMAGE TEXT */}
                    {imageTextSection && (
                        <ArticleCard
                            title={imageTextSection.title || "Architecture & place"}
                            image={imageTextSection.image}
                            text={imageTextSection.text}
                        />
                    )}

                    {/* FULL IMAGE */}
                    {fullImageSection && (
                        <ArticleCard
                            title={fullImageSection.title || "The architectural setting"}
                            image={fullImageSection.image}
                            text={fullImageSection.caption}
                        />
                    )}

                    {/* MULTI IMAGE CARD */}
                    {twoImagesSection && (
                        <div className="border border-black/10 rounded-[8px] p-4 bg-[#faf9f6]">
                            <h2 className="font-semibold text-lg mb-4">
                                {twoImagesSection.title || "Architectural layers"}
                            </h2>

                            <div className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-[6px]">
                                {twoImagesSection.images
                                    ?.slice(0, 4)
                                    .map((img: string, index: number) => (
                                        <img
                                            key={index}
                                            src={img}
                                            alt={`${data.title} ${index + 1}`}
                                            className="w-full aspect-[4/3] object-cover"
                                        />
                                    ))}
                            </div>

                            {twoImagesSection.caption && (
                                <p className="mt-4 text-sm leading-6 text-black/65">
                                    {twoImagesSection.caption}
                                </p>
                            )}

                            <p className="mt-5 text-sm font-medium">
                                Read more →
                            </p>
                        </div>
                    )}

                    {/* VIDEO */}
                    {videoSection && (
                        <div className="border border-black/10 rounded-[8px] p-4 bg-[#faf9f6]">
                            <h2 className="font-semibold text-lg mb-4">
                                Experience {data.city}
                            </h2>

                            <div className="relative rounded-[6px] overflow-hidden bg-black/10">
                                {videoSection.url ? (
                                    <video
                                        src={videoSection.url}
                                        controls
                                        muted
                                        playsInline
                                        className="w-full aspect-video object-cover"
                                    />
                                ) : (
                                    <img
                                        src={data.hero}
                                        alt={data.title}
                                        className="w-full aspect-video object-cover"
                                    />
                                )}

                                {!videoSection.url && (
                                    <div className="absolute inset-0 grid place-items-center">
                                        <div className="w-16 h-16 rounded-full border border-white bg-black/35 backdrop-blur-sm text-white grid place-items-center text-xl">
                                            ▶
                                        </div>
                                    </div>
                                )}
                            </div>

                            {videoSection.caption && (
                                <p className="mt-4 text-sm leading-6 text-black/65">
                                    {videoSection.caption}
                                </p>
                            )}

                            <p className="mt-5 text-sm font-medium">
                                Watch the full video →
                            </p>
                        </div>
                    )}

                    {/* QUOTE */}
                    {quoteSection && (
                        <div className="border border-black/10 rounded-[8px] bg-[#f0ede6] min-h-[360px] flex items-center justify-center p-8 md:p-10 text-center">
                            <blockquote className="font-serif text-2xl md:text-3xl leading-[1.35] max-w-sm">
                                <span className="block text-6xl text-black/25 leading-none mb-3">
                                    “
                                </span>

                                {quoteSection.text}
                            </blockquote>
                        </div>
                    )}

                    {/* MAGAZINE */}
                    {magazineSection && (
                        <div className="border border-black/10 rounded-[8px] p-5 md:p-6 bg-[#f0ede6]">
                            <h2 className="font-semibold text-lg mb-5">
                                Architecture Magazine
                            </h2>

                            <div className="flex gap-5 items-start">

                                <div className="w-[42%] aspect-[3/4] bg-black/5 overflow-hidden rounded-[4px]">
                                    <img
                                        src={data.hero}
                                        alt={`${data.title} magazine`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="flex-1">
                                    <p className="text-sm leading-6 text-black/65">
                                        A deeper look at the architecture,
                                        history and urban structure of{" "}
                                        {data.title}.
                                    </p>

                                    {magazineSection.archUrl && (
                                        <a
                                            href={magazineSection.archUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-block mt-6"
                                        >
                                            <Button>
                                                Read the magazine
                                            </Button>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* ============================= */}
                {/* EXISTING GALLERY */}
                {/* ============================= */}

                <div className="mt-20 md:mt-28 pt-10 border-t border-black/10">
                    <ArchitectGallery
                        city={data.city}
                        project={project}
                    />
                </div>

                {/* Bottom actions */}
                <div className="mt-12 flex flex-col sm:flex-row gap-4">
                    {magazineSection?.archUrl && (
                        <a
                            href={magazineSection.archUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <Button>Read Edition</Button>
                        </a>
                    )}

                    <ShareButton
                        title={data.title}
                        text={data.intro}
                    />
                </div>
            </div>
        </article>
    )
}



function InfoBlock({
                       label,
                       value,
                   }: {
    label: string
    value: string
}) {
    return (
        <div className="py-6 border-b border-black/10 first:pt-0">
            <p className="text-xs uppercase tracking-[0.16em] text-black/45 mb-2">
                {label}
            </p>

            <p className="text-[15px] leading-6">
                {value}
            </p>
        </div>
    )
}



function ArticleCard({
                         title,
                         image,
                         text,
                     }: {
    title: string
    image?: string
    text?: string
}) {
    return (
        <div className="border border-black/10 rounded-[8px] p-4 bg-[#faf9f6]">
            <h2 className="font-semibold text-lg mb-4">
                {title}
            </h2>

            {image && (
                <div className="rounded-[6px] overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full aspect-[4/3] object-cover"
                    />
                </div>
            )}

            {text && (
                <p className="mt-4 text-sm leading-6 text-black/65">
                    {text}
                </p>
            )}

            <p className="mt-5 text-sm font-medium">
                Read more →
            </p>
        </div>
    )
}