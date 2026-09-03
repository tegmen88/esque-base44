import { useEffect, useRef } from "react"
import { Link, useParams } from "react-router-dom"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

import { architectProjects } from "../../ts/architectProjects.ts"


export default function ArchitectDetail() {
    const { project } = useParams<{ project: string }>()

    if (!project) {
        return <div className="py-32 text-center">Project not found</div>
    }

    const data = architectProjects[
        project as keyof typeof architectProjects
        ] as any

    if (!data) {
        return <div className="py-32 text-center">Project not found</div>
    }

    const imageText = data.sections?.find(
        (item: any) => item.type === "image-text"
    )

    const fullImage = data.sections?.find(
        (item: any) => item.type === "full-image"
    )

    const twoImages = data.sections?.find(
        (item: any) => item.type === "two-images"
    )

    const video = data.sections?.find(
        (item: any) => item.type === "video"
    )

    const quote = data.sections?.find(
        (item: any) => item.type === "quote"
    )

    const magazine = data.sections?.find(
        (item: any) => item.type === "arch-magazine"
    )

    return (
        <div className="w-full bg-white text-[#181816]">
            <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-5 sm:px-6 md:px-7">

                {/* BREADCRUMB */}
                <div className="nav mb-6 flex flex-wrap items-center gap-2 text-[11px] text-black/50">
                    <Link to="/" className="hover:text-black">
                        Home
                    </Link>

                    <Chevron />

                    <Link to="/architecture" className="hover:text-black">
                        Destinations
                    </Link>

                    <Chevron />

                    <Link
                        to={`/architecture?city=${encodeURIComponent(data.city)}`}
                        className="hover:text-black"
                    >
                        {prettyCity(data.city)}
                    </Link>

                    <Chevron />

                    <span className="text-black/70">
                        {data.title}
                    </span>
                </div>


                {/* PAGE GRID */}
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_210px]">

                    {/* LEFT */}
                    <div className="min-w-0">

                        <h1 className="text-[47px] sm:text-[54px] md:text-[60px]">
                            {data.title}
                        </h1>

                        {data.subtitle && (
                            <p className="!mt-3 !max-w-none text-[14px] font-medium text-black/75">
                                {data.subtitle}
                            </p>
                        )}


                        {/* META */}
                        <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] text-black/55">
                            <span className="flex items-center gap-2">
                                <PinIcon />
                                {data.location}
                            </span>

                            <span>•</span>

                            <span className="flex items-center gap-2">
                                <CalendarIcon />
                                {data.year}
                            </span>

                            <span>•</span>

                            <span className="flex items-center gap-2">
                                <LayersIcon />
                                Architecture Guide
                            </span>
                        </div>


                        {/* HERO */}
                        <div className="mt-6 grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,2.72fr)_minmax(185px,.96fr)]">

                            <div className="h-[470px] overflow-hidden rounded-md">
                                <img
                                    src={data.hero}
                                    alt={data.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="grid h-[470px] grid-rows-[230px_232px] gap-2">
                                <div className="overflow-hidden rounded-md">
                                    <img
                                        src={
                                            data.detailImage ||
                                            imageText?.image ||
                                            data.hero
                                        }
                                        alt={`${data.title} detail`}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <MapboxPanel
                                    position={data.map}
                                    title={data.title}
                                />
                            </div>
                        </div>


                        {/* INTRO */}
                        <p className="!mt-7 !max-w-[760px] text-[13px]">
                            {data.intro}
                        </p>


                        {/* CARDS */}
                        <div className="mt-12 grid grid-cols-1 gap-2.5 md:grid-cols-3">

                            {imageText && (
                                <ArticleCard
                                    title={imageText.title}
                                    image={imageText.image}
                                    text={imageText.text}
                                />
                            )}

                            {fullImage && (
                                <ArticleCard
                                    title={fullImage.title}
                                    image={fullImage.image}
                                    text={fullImage.caption}
                                />
                            )}

                            {twoImages && (
                                <div className={cardClass}>
                                    <h2 className={cardTitleClass}>
                                        {twoImages.title}
                                    </h2>

                                    <div className="grid h-[126px] grid-cols-4 gap-[2px] overflow-hidden rounded-md">
                                        {twoImages.images
                                            ?.slice(0, 4)
                                            .map((src: string, index: number) => (
                                                <img
                                                    key={index}
                                                    src={src}
                                                    alt={`${data.title} ${index + 1}`}
                                                    className="h-full w-full object-cover"
                                                />
                                            ))}
                                    </div>

                                    <p className={cardTextClass}>
                                        {twoImages.caption}
                                    </p>

                                    <ReadMore />
                                </div>
                            )}


                            {/* VIDEO */}
                            {video && (
                                <div className={cardClass}>
                                    <h2 className={cardTitleClass}>
                                        Experience {prettyCity(data.city)}
                                    </h2>

                                    <div className="relative h-[126px] overflow-hidden rounded-md bg-black">
                                        <video
                                            src={video.url}
                                            playsInline
                                            preload="metadata"
                                            className="h-full w-full object-cover"
                                        />

                                        <a
                                            href={video.url || undefined}
                                            target={video.url ? "_blank" : undefined}
                                            rel="noreferrer"
                                            className="absolute inset-0 flex items-center justify-center"
                                        >
                                            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-black/25">
                                                <PlayIcon />
                                            </span>
                                        </a>
                                    </div>

                                    <p className={cardTextClass}>
                                        {video.caption}
                                    </p>

                                    <a
                                        href={video.url || undefined}
                                        target={video.url ? "_blank" : undefined}
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 text-[10px] font-semibold"
                                    >
                                        Watch the full video
                                        <ArrowIcon />
                                    </a>
                                </div>
                            )}


                            {/* QUOTE */}
                            {quote && (
                                <div className="flex h-[280px] items-center justify-center rounded-md border border-black/10 bg-[#f5f3ee] px-7 text-center">
                                    <div>
                                        <QuoteIcon />

                                        <div className="mx-auto mt-3 max-w-[205px] font-serif text-[20px] leading-[1.35]">
                                            {quote.text}
                                        </div>
                                    </div>
                                </div>
                            )}


                            {/* MAGAZINE */}
                            {magazine && (
                                <div className={cardClass}>
                                    <h2 className={cardTitleClass}>
                                        Architecture Magazine
                                    </h2>

                                    <div className="grid grid-cols-[101px_1fr] gap-3.5">
                                        <div className="relative h-[145px] overflow-hidden rounded">
                                            <img
                                                src={data.magazineCover || data.hero}
                                                alt={`${data.title} magazine`}
                                                className="h-full w-full object-cover"
                                            />

                                            <div className="absolute inset-x-0 top-0 bg-white/90 py-2 text-center text-[8px] tracking-widest">
                                                ARCHTESQUE
                                            </div>
                                        </div>

                                        <div className="flex min-w-0 flex-col">
                                            <p className="!m-0 !max-w-none text-[10px]">
                                                A deeper look at the architecture,
                                                history and urban structure of{" "}
                                                {data.title}.
                                            </p>

                                            {magazine.archUrl && (
                                                <a
                                                    href={magazine.archUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-auto inline-flex w-fit items-center gap-1 rounded bg-black px-3 py-2 text-[9px] text-white"
                                                >
                                                    Read the magazine
                                                    <ArrowWhiteIcon />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>


                    {/* SIDEBAR */}
                    <div className="self-start border-l border-black/10 pl-5">

                        <SidebarItem
                            icon={<PeriodIcon />}
                            title="Period"
                        >
                            <strong>{data.period}</strong>

                            {data.periodDescription && (
                                <p className="!mt-2 !mb-0 !max-w-none">
                                    {data.periodDescription}
                                </p>
                            )}
                        </SidebarItem>

                        <SidebarItem
                            icon={<StyleIcon />}
                            title="Styles"
                        >
                            {data.styles}
                        </SidebarItem>

                        <SidebarItem
                            icon={<SidebarPinIcon />}
                            title="City"
                        >
                            {prettyCity(data.city)}
                        </SidebarItem>

                        <SidebarItem
                            icon={<MaterialsIcon />}
                            title="Typical materials"
                        >
                            {data.materials}
                        </SidebarItem>

                        <SidebarItem
                            icon={<BestTimeIcon />}
                            title="Best time to visit"
                            last
                        >
                            {data.bestTime}
                        </SidebarItem>


                        {/* NOTES */}
                        <div className="mt-5 rounded-md bg-[#f5f3ee] p-4">
                            <h3 className="!m-0 text-[11px] font-semibold">
                                Architecture notes
                            </h3>

                            <p className="!mt-3 !mb-0 !max-w-none text-[10px]">
                                {data.architectureNotes}
                            </p>

                            <ReadMore />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


/* ============================================================= */
/* ARTICLE CARD */
/* ============================================================= */

function ArticleCard({
                         title,
                         image,
                         text,
                     }: {
    title: string
    image: string
    text: string
}) {
    return (
        <div className={cardClass}>
            <h2 className={cardTitleClass}>
                {title}
            </h2>

            <img
                src={image}
                alt={title}
                className="h-[126px] w-full rounded-md object-cover"
            />

            <p className={cardTextClass}>
                {text}
            </p>

            <ReadMore />
        </div>
    )
}


/* ============================================================= */
/* SIDEBAR ITEM */
/* ============================================================= */

function SidebarItem({
                         icon,
                         title,
                         children,
                         last = false,
                     }: {
    icon: React.ReactNode
    title: string
    children: React.ReactNode
    last?: boolean
}) {
    return (
        <div className={`py-4 ${last ? "" : "border-b border-black/10"}`}>
            <div className="grid grid-cols-[26px_1fr] gap-3">
                <div className="text-[#9b927e]">
                    {icon}
                </div>

                <div>
                    <h3 className="!m-0 text-[10.5px] font-semibold">
                        {title}
                    </h3>

                    <div className="mt-2.5 text-[10px] leading-relaxed text-black/65">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}


/* ============================================================= */
/* READ MORE */
/* ============================================================= */

function ReadMore() {
    return (
        <a
            href="#"
            className="inline-flex items-center gap-2 text-[10px] font-semibold"
        >
            Read more
            <ArrowIcon />
        </a>
    )
}


/* ============================================================= */
/* MAPBOX */
/* ============================================================= */

function MapboxPanel({
                         position,
                         title,
                     }: {
    position?: {
        lng: number
        lat: number
        zoom: number
    }
    title: string
}) {
    const containerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const token = import.meta.env.VITE_MAPBOX_TOKEN

        if (!containerRef.current || !token || !position) return

        mapboxgl.accessToken = token

        const map = new mapboxgl.Map({
            container: containerRef.current,
            style: "mapbox://styles/mapbox/light-v11",
            center: [position.lng, position.lat],
            zoom: position.zoom,
            attributionControl: false,
        })

        map.addControl(
            new mapboxgl.NavigationControl({
                showCompass: true,
                showZoom: false,
            }),
            "bottom-left"
        )

        new mapboxgl.Marker({ color: "#958a73" })
            .setLngLat([position.lng, position.lat])
            .setPopup(
                new mapboxgl.Popup({ offset: 16 }).setText(title)
            )
            .addTo(map)

        return () => map.remove()
    }, [position, title])

    return (
        <div className="relative h-full overflow-hidden rounded-md bg-[#e4eef0]">
            <div
                ref={containerRef}
                className="absolute inset-0"
            />
        </div>
    )
}


/* ============================================================= */
/* SHARED CARD STYLE */
/* ============================================================= */

const cardClass =
    "grid h-[280px] min-w-0 grid-rows-[auto_126px_1fr_auto] gap-y-3 overflow-hidden rounded-md border border-black/10 bg-white p-[13px]"

const cardTitleClass =
    "!m-0 text-[11.5px] font-semibold leading-tight"

const cardTextClass =
    "!m-0 !max-w-none overflow-hidden text-[9.5px] leading-[1.55]"


function prettyCity(value: string) {
    return value
        .split("-")
        .map(
            word =>
                word.charAt(0).toUpperCase() +
                word.slice(1)
        )
        .join(" ")
}


/* ============================================================= */
/* ICONS */
/* ============================================================= */

function Chevron() {
    return (
        <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="m9 18 6-6-6-6" />
        </svg>
    )
}

function PinIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9a9079">
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.2" />
        </svg>
    )
}

function CalendarIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9a9079">
            <rect x="3" y="5" width="18" height="16" rx="1" />
            <path d="M7 3v4M17 3v4M3 10h18" />
        </svg>
    )
}

function LayersIcon() {
    return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9a9079">
            <path d="m12 3 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 16 9 5 9-5" />
        </svg>
    )
}

function PeriodIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor">
            <path d="M4 11h24L16 4 4 11Z" />
            <path d="M6 14h20M5 25h22M3 28h26" />
            <path d="M8 14v11M13 14v11M19 14v11M24 14v11" />
        </svg>
    )
}

function StyleIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor">
            <path d="M7 5h18M8 8h16M10 11h12" />
            <path d="M12 11v14M16 11v14M20 11v14" />
            <path d="M9 25h14M7 28h18" />
        </svg>
    )
}

function SidebarPinIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor">
            <path d="M26 13c0 7-10 15-10 15S6 20 6 13a10 10 0 1 1 20 0Z" />
            <circle cx="16" cy="13" r="3" />
        </svg>
    )
}

function MaterialsIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor">
            <path d="M3 6h26v20H3z" />
            <path d="M3 13h26M3 20h26" />
            <path d="M10 6v7M21 6v7M7 13v7M18 13v7M25 13v7M11 20v6M22 20v6" />
        </svg>
    )
}

function BestTimeIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor">
            <rect x="5" y="7" width="22" height="20" rx="1" />
            <path d="M10 4v6M22 4v6M5 12h22" />
            <path d="M11 18h10M11 22h7" />
        </svg>
    )
}

function PlayIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
            <path d="m9 6 9 6-9 6V6Z" />
        </svg>
    )
}

function QuoteIcon() {
    return (
        <svg
            className="mx-auto"
            width="29"
            height="25"
            viewBox="0 0 40 34"
            fill="#9a9079"
        >
            <path d="M4 19C4 10 9 5 17 3v5c-5 2-7 5-7 9h7v14H4V19Zm19 0c0-9 5-14 13-16v5c-5 2-7 5-7 9h7v14H23V19Z" />
        </svg>
    )
}

function ArrowIcon() {
    return (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}

function ArrowWhiteIcon() {
    return (
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="white">
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}