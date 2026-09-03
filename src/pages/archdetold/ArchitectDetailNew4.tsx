import { useEffect, useRef } from "react"
import { Link, useParams } from "react-router-dom"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

import { architectProjects } from "../../ts/architectProjects.ts"

export default function ArchitectDetail() {
    const { project } = useParams<{ project: string }>()

    if (!project) {
        return (
            <div className="py-32 text-center text-sm">
                Project not found
            </div>
        )
    }

    const data = architectProjects[
        project as keyof typeof architectProjects
        ] as any

    if (!data) {
        return (
            <div className="py-32 text-center text-sm">
                Project not found
            </div>
        )
    }

    const imageText = data.sections?.find(
        (section: any) => section.type === "image-text"
    )

    const fullImage = data.sections?.find(
        (section: any) => section.type === "full-image"
    )

    const twoImages = data.sections?.find(
        (section: any) => section.type === "two-images"
    )

    const video = data.sections?.find(
        (section: any) => section.type === "video"
    )

    const quote = data.sections?.find(
        (section: any) => section.type === "quote"
    )

    const magazine = data.sections?.find(
        (section: any) => section.type === "arch-magazine"
    )

    return (
        <article className="w-full bg-white text-[#171717]">
            <div className="mx-auto max-w-[1120px] px-5 pt-5 pb-10 sm:px-6 md:px-7">

                {/* Breadcrumb */}
                <nav className="mb-[24px] flex flex-wrap items-center gap-[7px] text-[11px] leading-none text-[#777]">
                    <Link
                        to="/"
                        className="transition-opacity hover:opacity-50"
                    >
                        Home
                    </Link>

                    <BreadcrumbArrow />

                    <Link
                        to="/architecture"
                        className="transition-opacity hover:opacity-50"
                    >
                        Destinations
                    </Link>

                    <BreadcrumbArrow />

                    <Link
                        to={`/architecture?city=${encodeURIComponent(data.city)}`}
                        className="transition-opacity hover:opacity-50"
                    >
                        {prettyCity(data.city)}
                    </Link>

                    <BreadcrumbArrow />

                    <span className="text-[#555]">
                        {data.title}
                    </span>
                </nav>

                {/* Main layout */}
                <div className="grid grid-cols-1 gap-[24px] xl:grid-cols-[minmax(0,1fr)_220px]">

                    {/* LEFT */}
                    <div className="min-w-0">

                        {/* Heading */}
                        <h1 className="font-serif text-[47px] leading-[0.98] tracking-[-0.045em] sm:text-[54px] md:text-[60px]">
                            {data.title}
                        </h1>

                        {data.subtitle && (
                            <p className="mt-[13px] text-[14px] font-medium leading-[1.4] text-[#333]">
                                {data.subtitle}
                            </p>
                        )}

                        {/* Meta */}
                        <div className="mt-[18px] flex flex-wrap items-center gap-[10px] text-[11px] text-[#676767]">
                            <span className="flex items-center gap-[7px]">
                                <MetaPinIcon />
                                {data.location}
                            </span>

                            <span className="text-[#aaa]">
                                •
                            </span>

                            <span className="flex items-center gap-[7px]">
                                <MetaCalendarIcon />
                                {data.year}
                            </span>

                            <span className="text-[#aaa]">
                                •
                            </span>

                            <span className="flex items-center gap-[7px]">
                                <MetaLayersIcon />
                                Architecture Guide
                            </span>
                        </div>

                        {/* Hero grid */}
                        <div className="mt-[22px] grid grid-cols-1 gap-[8px] md:grid-cols-[minmax(0,2.72fr)_minmax(185px,.96fr)]">

                            {/* Big image */}
                            <div className="h-[420px] overflow-hidden rounded-[5px] sm:h-[460px] md:h-[470px]">
                                <img
                                    src={data.hero}
                                    alt={data.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            {/* Detail + map */}
                            <div className="grid h-[470px] grid-rows-[230px_232px] gap-[8px]">

                                <div className="overflow-hidden rounded-[5px]">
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

                        {/* Intro */}
                        <p className="mt-[28px] max-w-[760px] text-[13px] leading-[1.7] text-[#393939]">
                            {data.intro}
                        </p>

                        {/* Cards row 1 */}
                        <div className="mt-[46px] grid grid-cols-1 gap-[10px] md:grid-cols-3">

                            {imageText && (
                                <ArticleCard
                                    title={
                                        imageText.title ||
                                        "Architecture & place"
                                    }
                                    image={imageText.image}
                                    text={imageText.text}
                                />
                            )}

                            {fullImage && (
                                <ArticleCard
                                    title={
                                        fullImage.title ||
                                        "The historic heart"
                                    }
                                    image={fullImage.image}
                                    text={fullImage.caption}
                                />
                            )}

                            {twoImages && (
                                <article className={cardClass}>
                                    <h2 className={cardHeadingClass}>
                                        {twoImages.title ||
                                            "Architectural layers"}
                                    </h2>

                                    <div className="grid h-[128px] grid-cols-4 gap-[2px] overflow-hidden rounded-[4px]">
                                        {twoImages.images
                                            ?.slice(0, 4)
                                            .map(
                                                (
                                                    src: string,
                                                    index: number
                                                ) => (
                                                    <img
                                                        key={index}
                                                        src={src}
                                                        alt={`${data.title} detail ${index + 1}`}
                                                        className="h-full w-full object-cover"
                                                    />
                                                )
                                            )}
                                    </div>

                                    <p className={cardTextClass}>
                                        {twoImages.caption}
                                    </p>

                                    <ReadMore />
                                </article>
                            )}
                        </div>

                        {/* Cards row 2 */}
                        <div className="mt-[10px] grid grid-cols-1 gap-[10px] md:grid-cols-3">

                            {/* Video */}
                            {video && (
                                <article className={cardClass}>
                                    <h2 className={cardHeadingClass}>
                                        Experience {prettyCity(data.city)}
                                    </h2>

                                    <div className="relative h-[128px] overflow-hidden rounded-[4px] bg-black">

                                        {video.url ? (
                                            <video
                                                src={video.url}
                                                controls
                                                playsInline
                                                preload="metadata"
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <>
                                                <img
                                                    src={
                                                        imageText?.image ||
                                                        data.hero
                                                    }
                                                    alt=""
                                                    className="h-full w-full object-cover"
                                                />

                                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                                    <div className="flex h-[49px] w-[49px] items-center justify-center rounded-full border border-white bg-black/20">
                                                        <PlayIcon />
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    <p className={cardTextClass}>
                                        {video.caption}
                                    </p>

                                    <a
                                        href={video.url || "#"}
                                        target={video.url ? "_blank" : undefined}
                                        rel="noreferrer"
                                        className="mt-[13px] inline-flex items-center gap-[6px] text-[10px] font-semibold transition-opacity hover:opacity-50"
                                    >
                                        Watch the full video
                                        <ArrowIcon />
                                    </a>
                                </article>
                            )}

                            {/* Quote */}
                            {quote && (
                                <article className="flex min-h-[282px] items-center justify-center rounded-[5px] border border-[#dedede] bg-[#f5f3ee] px-[22px] text-center">
                                    <div>
                                        <QuoteIcon />

                                        <blockquote className="mx-auto mt-[10px] max-w-[210px] font-serif text-[21px] leading-[1.33]">
                                            {quote.text}
                                        </blockquote>
                                    </div>
                                </article>
                            )}

                            {/* Magazine */}
                            {magazine && (
                                <article className={cardClass}>
                                    <h2 className={cardHeadingClass}>
                                        Architecture Magazine
                                    </h2>

                                    <div className="mt-[18px] grid grid-cols-[103px_1fr] gap-[14px]">
                                        <div className="relative h-[145px] overflow-hidden rounded-[3px]">
                                            <img
                                                src={
                                                    data.magazineCover ||
                                                    data.hero
                                                }
                                                alt={`${data.title} magazine`}
                                                className="h-full w-full object-cover"
                                            />

                                            <div className="absolute inset-x-0 top-0 bg-white/90 py-[7px] text-center text-[8px] tracking-[0.09em]">
                                                ARCHTESQUE
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[10px] leading-[1.55] text-[#555]">
                                                A deeper look at the architecture,
                                                history and urban structure of{" "}
                                                {data.title}.
                                            </p>

                                            {magazine.archUrl && (
                                                <a
                                                    href={magazine.archUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-[18px] inline-flex items-center gap-[5px] rounded-[3px] bg-[#171717] px-[10px] py-[8px] text-[9px] text-white transition-opacity hover:opacity-80"
                                                >
                                                    Read the magazine
                                                    <ArrowWhiteIcon />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            )}
                        </div>
                    </div>

                    {/* RIGHT SIDEBAR */}
                    <aside className="border-l border-[#e4e4e4] pl-[23px]">

                        <SidebarItem
                            icon={<PeriodIcon />}
                            title="Period"
                        >
                            <p className="font-medium">
                                {data.period}
                            </p>

                            {data.periodDescription && (
                                <p className="mt-[11px]">
                                    {data.periodDescription}
                                </p>
                            )}
                        </SidebarItem>

                        <SidebarItem
                            icon={<StyleIcon />}
                            title="Styles"
                        >
                            <p>
                                {data.styles}
                            </p>
                        </SidebarItem>

                        <SidebarItem
                            icon={<SidebarPinIcon />}
                            title="City"
                        >
                            <p>
                                {prettyCity(data.city)}
                            </p>
                        </SidebarItem>

                        <SidebarItem
                            icon={<MaterialsIcon />}
                            title="Typical materials"
                        >
                            <p>
                                {data.materials}
                            </p>
                        </SidebarItem>

                        <SidebarItem
                            icon={<BestTimeIcon />}
                            title="Best time to visit"
                            last
                        >
                            <p>
                                {data.bestTime}
                            </p>
                        </SidebarItem>

                        {/* Architecture notes */}
                        <div className="mt-[22px] rounded-[5px] bg-[#f5f3ee] px-[17px] py-[17px]">
                            <h3 className="text-[12px] font-semibold">
                                Architecture notes
                            </h3>

                            <p className="mt-[12px] text-[10px] leading-[1.65] text-[#444]">
                                {data.architectureNotes}
                            </p>

                            <ReadMore />
                        </div>
                    </aside>
                </div>
            </div>
        </article>
    )
}


/* ============================================================= */
/* MAPBOX */
/* ============================================================= */

function MapboxPanel({
                         position,
                         title,
                     }: {
    position: {
        lng: number
        lat: number
        zoom: number
    }
    title: string
}) {
    const containerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const token = import.meta.env.VITE_MAPBOX_TOKEN

        if (!containerRef.current || !token || !position) {
            return
        }

        mapboxgl.accessToken = token

        const map = new mapboxgl.Map({
            container: containerRef.current,
            style: "mapbox://styles/mapbox/light-v11",
            center: [position.lng, position.lat],
            zoom: position.zoom,
            attributionControl: false,
            interactive: true,
        })

        map.addControl(
            new mapboxgl.NavigationControl({
                showCompass: true,
                showZoom: false,
            }),
            "bottom-left"
        )

        new mapboxgl.Marker({
            color: "#958a73",
        })
            .setLngLat([position.lng, position.lat])
            .setPopup(
                new mapboxgl.Popup({
                    offset: 16,
                }).setText(title)
            )
            .addTo(map)

        return () => {
            map.remove()
        }
    }, [
        position?.lng,
        position?.lat,
        position?.zoom,
        title,
    ])

    return (
        <div className="relative h-full overflow-hidden rounded-[5px] bg-[#e4eef0]">
            <div
                ref={containerRef}
                className="absolute inset-0"
            />

            {!import.meta.env.VITE_MAPBOX_TOKEN && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#e4eef0] px-5 text-center text-[10px] text-[#555]">
                    Add VITE_MAPBOX_TOKEN to your .env
                </div>
            )}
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
        <article className={cardClass}>
            <h2 className={cardHeadingClass}>
                {title}
            </h2>

            <img
                src={image}
                alt={title}
                className="h-[128px] w-full rounded-[4px] object-cover"
            />

            <p className={cardTextClass}>
                {text}
            </p>

            <ReadMore />
        </article>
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
        <section
            className={
                last
                    ? "py-[17px]"
                    : "border-b border-[#e4e4e4] py-[17px]"
            }
        >
            <div className="grid grid-cols-[28px_1fr] gap-[10px]">

                <div className="text-[#9a9079]">
                    {icon}
                </div>

                <div>
                    <h3 className="mb-[9px] text-[10px] font-semibold">
                        {title}
                    </h3>

                    <div className="text-[10px] leading-[1.65] text-[#444]">
                        {children}
                    </div>
                </div>
            </div>
        </section>
    )
}


/* ============================================================= */
/* READ MORE */
/* ============================================================= */

function ReadMore() {
    return (
        <button
            type="button"
            className="mt-[13px] inline-flex items-center gap-[6px] text-[10px] font-semibold transition-opacity hover:opacity-50"
        >
            Read more
            <ArrowIcon />
        </button>
    )
}


/* ============================================================= */
/* SHARED CARD CLASSES */
/* ============================================================= */

const cardClass = `
    min-h-[282px]
    rounded-[5px]
    border
    border-[#dedede]
    bg-white
    px-[13px]
    py-[13px]
`

const cardHeadingClass = `
    mb-[12px]
    text-[12px]
    font-semibold
    leading-[1.2]
`

const cardTextClass = `
    mt-[11px]
    text-[9.5px]
    leading-[1.58]
    text-[#444]
`


/* ============================================================= */
/* HELPER */
/* ============================================================= */

function prettyCity(value: string) {
    if (!value) return ""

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
/* SVG ICONS */
/* ============================================================= */

function BreadcrumbArrow() {
    return (
        <svg
            width="7"
            height="7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    )
}


function MetaPinIcon() {
    return (
        <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.7"
        >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle
                cx="12"
                cy="10"
                r="2.2"
            />
        </svg>
    )
}


function MetaCalendarIcon() {
    return (
        <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.6"
        >
            <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="1"
            />

            <path d="M7 3v4M17 3v4M3 10h18" />
        </svg>
    )
}


function MetaLayersIcon() {
    return (
        <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.55"
        >
            <path d="m12 3 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 16 9 5 9-5" />
        </svg>
    )
}


function PeriodIcon() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
        >
            <path d="M4 11h24L16 4 4 11Z" />
            <path d="M6 14h20M5 25h22M3 28h26" />
            <path d="M8 14v11M13 14v11M19 14v11M24 14v11" />
        </svg>
    )
}


function StyleIcon() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
        >
            <path d="M7 5h18M8 8h16M10 11h12" />
            <path d="M12 11v14M16 11v14M20 11v14" />
            <path d="M9 25h14M7 28h18" />
        </svg>
    )
}


function SidebarPinIcon() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.55"
        >
            <path d="M26 13c0 7-10 15-10 15S6 20 6 13a10 10 0 1 1 20 0Z" />

            <circle
                cx="16"
                cy="13"
                r="3"
            />
        </svg>
    )
}


function MaterialsIcon() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
        >
            <path d="M3 6h26v20H3z" />

            <path d="M3 13h26M3 20h26" />

            <path d="M10 6v7M21 6v7M7 13v7M18 13v7M25 13v7M11 20v6M22 20v6" />
        </svg>
    )
}


function BestTimeIcon() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
        >
            <rect
                x="5"
                y="7"
                width="22"
                height="20"
                rx="1"
            />

            <path d="M10 4v6M22 4v6M5 12h22" />

            <path d="M11 18h10M11 22h7" />
        </svg>
    )
}


function PlayIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="white"
        >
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
        <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}


function ArrowWhiteIcon() {
    return (
        <svg
            width="9"
            height="9"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.7"
        >
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}