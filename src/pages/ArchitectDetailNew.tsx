import { useParams } from "react-router-dom"
import type { ReactNode } from "react"
import { architectProjects } from "../ts/architectProjects"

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

    const detailImage =
        data.detailImage ||
        imageText?.image ||
        data.hero

    return (
        <article className="min-h-screen bg-[#f8f6f1] text-[#181816]">
            <div className="max-w-[1180px] mx-auto px-5 sm:px-7 py-5 md:py-7">

                {/* ===================================================== */}
                {/* BREADCRUMB */}
                {/* ===================================================== */}

                <div className="flex items-center flex-wrap gap-[7px] text-[11px] text-black/45 mb-7">
                    <span>Home</span>
                    <Chevron />
                    <span>Destinations</span>
                    <Chevron />
                    <span>{prettyCity(data.city)}</span>
                    <Chevron />
                    <span>{data.title}</span>
                </div>


                {/* ===================================================== */}
                {/* MAIN TWO-COLUMN PAGE */}
                {/* ===================================================== */}

                <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_220px] gap-[26px]">

                    {/* ================================================= */}
                    {/* LEFT SIDE */}
                    {/* ================================================= */}

                    <div>

                        {/* TITLE */}

                        <h1
                            className="
                                font-serif
                                text-[44px]
                                sm:text-[52px]
                                md:text-[58px]
                                leading-[1]
                                tracking-[-0.04em]
                            "
                        >
                            {data.title}
                        </h1>


                        {/* SUBTITLE */}

                        <p className="mt-4 text-[14px] font-medium text-black/80">
                            {data.subtitle ||
                                `The architecture of ${data.location}`}
                        </p>


                        {/* META */}

                        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-black/55">
                            <span className="flex items-center gap-[7px]">
                                <PinIcon />
                                {data.location}
                            </span>

                            <span className="text-black/25">•</span>

                            <span className="flex items-center gap-[7px]">
                                <CalendarIcon />
                                {data.year}
                            </span>

                            <span className="text-black/25">•</span>

                            <span className="flex items-center gap-[7px]">
                                <LayersIcon />
                                Architecture Guide
                            </span>
                        </div>


                        {/* ================================================= */}
                        {/* HERO — EXACT 2 + 1 LAYOUT */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-6
                                grid
                                grid-cols-1
                                md:grid-cols-[minmax(0,2.65fr)_minmax(180px,.95fr)]
                                gap-[7px]
                            "
                        >

                            {/* LARGE HERO */}

                            <div className="overflow-hidden rounded-[5px]">
                                <img
                                    src={data.hero}
                                    alt={data.title}
                                    className="
                                        w-full
                                        h-[390px]
                                        sm:h-[430px]
                                        md:h-[445px]
                                        object-cover
                                    "
                                />
                            </div>


                            {/* RIGHT STACK */}

                            <div className="grid grid-rows-2 gap-[7px]">

                                {/* DETAIL IMAGE */}

                                <div className="overflow-hidden rounded-[5px]">
                                    <img
                                        src={detailImage}
                                        alt={`${data.title} detail`}
                                        className="
                                            w-full
                                            h-full
                                            object-cover
                                        "
                                    />
                                </div>


                                {/* MAP */}

                                <div className="relative overflow-hidden rounded-[5px] bg-[#dce9eb]">
                                    {data.mapImage ? (
                                        <img
                                            src={data.mapImage}
                                            alt={`${data.title} map`}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <MapPlaceholder
                                            city={prettyCity(data.city)}
                                            title={data.title}
                                        />
                                    )}

                                    <div className="absolute bottom-[10px] left-[10px] w-[27px] h-[27px] rounded-full border border-black/50 bg-[#f8f6f1]/90 flex items-center justify-center">
                                        <Compass />
                                    </div>
                                </div>
                            </div>
                        </div>


                        {/* ================================================= */}
                        {/* INTRO */}
                        {/* ================================================= */}

                        <p
                            className="
                                mt-7
                                max-w-[720px]
                                text-[13px]
                                leading-[1.65]
                                text-black/75
                            "
                        >
                            {data.intro}
                        </p>


                        {/* ================================================= */}
                        {/* CARD ROW ONE */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[48px]
                                grid
                                grid-cols-1
                                md:grid-cols-3
                                gap-[10px]
                            "
                        >

                            {/* IMAGE + TEXT */}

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


                            {/* FULL IMAGE */}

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


                            {/* ARCHITECTURAL LAYERS */}

                            {twoImages && (
                                <div className={card}>
                                    <h2 className={cardHeading}>
                                        {twoImages.title ||
                                            "Architectural layers"}
                                    </h2>

                                    <div className="grid grid-cols-4 gap-[2px] overflow-hidden rounded-[4px]">
                                        {twoImages.images
                                            ?.slice(0, 4)
                                            .map(
                                                (
                                                    img: string,
                                                    i: number
                                                ) => (
                                                    <img
                                                        key={i}
                                                        src={img}
                                                        alt=""
                                                        className="
                                                            w-full
                                                            h-[125px]
                                                            object-cover
                                                        "
                                                    />
                                                )
                                            )}
                                    </div>

                                    <p className={cardParagraph}>
                                        {twoImages.caption}
                                    </p>

                                    <ReadMore />
                                </div>
                            )}
                        </div>


                        {/* ================================================= */}
                        {/* CARD ROW TWO */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[10px]
                                grid
                                grid-cols-1
                                md:grid-cols-3
                                gap-[10px]
                            "
                        >

                            {/* VIDEO */}

                            {video && (
                                <div className={card}>
                                    <h2 className={cardHeading}>
                                        Experience{" "}
                                        {prettyCity(data.city)}
                                    </h2>

                                    <div className="relative overflow-hidden rounded-[4px] aspect-[16/9] bg-black">
                                        {video.url ? (
                                            <video
                                                src={video.url}
                                                controls
                                                playsInline
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <img
                                                src={
                                                    imageText?.image ||
                                                    data.hero
                                                }
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />
                                        )}

                                        {!video.url && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-[50px] h-[50px] rounded-full border border-white bg-black/20 flex items-center justify-center">
                                                    <Play />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <p className={cardParagraph}>
                                        {video.caption}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold">
                                        Watch the full video
                                        <Arrow />
                                    </div>
                                </div>
                            )}


                            {/* QUOTE */}

                            {quote && (
                                <div
                                    className="
                                        min-h-[280px]
                                        border
                                        border-black/[0.09]
                                        rounded-[5px]
                                        bg-[#eeebe4]
                                        px-6
                                        py-5
                                        flex
                                        items-center
                                        justify-center
                                        text-center
                                    "
                                >
                                    <div>
                                        <QuoteMark />

                                        <blockquote
                                            className="
                                                max-w-[220px]
                                                mx-auto
                                                mt-3
                                                font-serif
                                                text-[21px]
                                                leading-[1.35]
                                            "
                                        >
                                            {quote.text}
                                        </blockquote>
                                    </div>
                                </div>
                            )}


                            {/* MAGAZINE */}

                            {magazine && (
                                <div className={card}>
                                    <h2 className={cardHeading}>
                                        Architecture Magazine
                                    </h2>

                                    <div className="grid grid-cols-[102px_1fr] gap-[13px] mt-4 items-start">

                                        <div className="relative overflow-hidden rounded-[3px] aspect-[3/4]">
                                            <img
                                                src={
                                                    data.magazineCover ||
                                                    data.hero
                                                }
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />

                                            <div
                                                className="
                                                    absolute
                                                    top-0
                                                    inset-x-0
                                                    bg-[#f8f6f1]/90
                                                    py-[6px]
                                                    text-center
                                                    text-[8px]
                                                    tracking-[0.10em]
                                                "
                                            >
                                                ARCHTESQUE
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[10px] leading-[1.55] text-black/70">
                                                A deeper look at the
                                                architecture, history
                                                and urban structure of{" "}
                                                {data.title}.
                                            </p>

                                            <a
                                                href={
                                                    magazine.archUrl ||
                                                    "#"
                                                }
                                                target={
                                                    magazine.archUrl
                                                        ? "_blank"
                                                        : undefined
                                                }
                                                rel="noreferrer"
                                                className="
                                                    inline-flex
                                                    items-center
                                                    gap-1
                                                    mt-5
                                                    bg-[#1b1b19]
                                                    text-white
                                                    rounded-[3px]
                                                    px-[10px]
                                                    py-[8px]
                                                    text-[9px]
                                                    whitespace-nowrap
                                                "
                                            >
                                                Read the magazine
                                                <ArrowWhite />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>


                    {/* ================================================= */}
                    {/* RIGHT SIDEBAR */}
                    {/* ================================================= */}

                    <aside
                        className="
                            xl:border-l
                            xl:border-black/[0.10]
                            xl:pl-[25px]
                        "
                    >

                        {/* PERIOD */}

                        <SidebarItem
                            icon={<Temple />}
                            title="Period"
                        >
                            <p className="font-medium text-black/80">
                                {data.period ||
                                    data.year}
                            </p>

                            {data.periodDescription && (
                                <p className="mt-3">
                                    {data.periodDescription}
                                </p>
                            )}
                        </SidebarItem>


                        {/* STYLES */}

                        <SidebarItem
                            icon={<Column />}
                            title="Styles"
                        >
                            <p>
                                {data.styles ||
                                    "Architecture, local tradition"}
                            </p>
                        </SidebarItem>


                        {/* CITY */}

                        <SidebarItem
                            icon={<LargePin />}
                            title="City"
                        >
                            <p>
                                {prettyCity(data.city)}
                            </p>
                        </SidebarItem>


                        {/* MATERIALS */}

                        <SidebarItem
                            icon={<Bricks />}
                            title="Typical materials"
                        >
                            <p>
                                {data.materials ||
                                    "Stone, plaster, wood"}
                            </p>
                        </SidebarItem>


                        {/* BEST TIME */}

                        <SidebarItem
                            icon={<SmallCalendar />}
                            title="Best time to visit"
                            last
                        >
                            <p>
                                {data.bestTime ||
                                    "April – October"}
                            </p>
                        </SidebarItem>


                        {/* ARCHITECTURE NOTES */}

                        <div
                            className="
                                mt-[20px]
                                bg-[#efede7]
                                rounded-[5px]
                                px-[17px]
                                py-[17px]
                            "
                        >
                            <h3 className="text-[13px] font-semibold">
                                Architecture notes
                            </h3>

                            <p
                                className="
                                    mt-4
                                    text-[10.5px]
                                    leading-[1.65]
                                    text-black/70
                                "
                            >
                                {data.architectureNotes ||
                                    data.intro}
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
/* ARTICLE CARD */
/* ============================================================= */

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
        <div className={card}>
            <h2 className={cardHeading}>
                {title}
            </h2>

            {image && (
                <img
                    src={image}
                    alt={title}
                    className="
                        w-full
                        h-[125px]
                        object-cover
                        rounded-[4px]
                    "
                />
            )}

            {text && (
                <p className={cardParagraph}>
                    {text}
                </p>
            )}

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
    icon: ReactNode
    title: string
    children: ReactNode
    last?: boolean
}) {
    return (
        <div
            className={`
                py-[18px]
                ${last
                ? ""
                : "border-b border-black/[0.09]"
            }
            `}
        >
            <div className="grid grid-cols-[28px_1fr] gap-[11px]">
                <div className="text-[#9a9079]">
                    {icon}
                </div>

                <div>
                    <h3 className="text-[11px] font-semibold mb-[9px]">
                        {title}
                    </h3>

                    <div className="text-[10.5px] leading-[1.65] text-black/70">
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
        <div
            className="
                mt-4
                flex
                items-center
                gap-[6px]
                text-[10px]
                font-semibold
            "
        >
            Read more
            <Arrow />
        </div>
    )
}


/* ============================================================= */
/* MAP */
/* ============================================================= */

function MapPlaceholder({
                            city,
                            title,
                        }: {
    city: string
    title: string
}) {
    return (
        <div className="relative w-full h-full min-h-[210px] bg-[#dce9eb]">

            <div
                className="
                    absolute
                    left-[14%]
                    top-[7%]
                    w-[72%]
                    h-[86%]
                    bg-[#efece4]
                    rounded-[45%_55%_48%_52%/36%_42%_58%_64%]
                    rotate-[-7deg]
                "
            />

            <div className="absolute left-[27%] top-[28%] w-[50%] h-px bg-black/10 rotate-[11deg]" />
            <div className="absolute left-[24%] top-[43%] w-[55%] h-px bg-black/10 rotate-[-8deg]" />
            <div className="absolute left-[30%] top-[57%] w-[48%] h-px bg-black/10 rotate-[14deg]" />

            <div className="absolute left-[42%] top-[20%] w-px h-[58%] bg-black/10 rotate-[8deg]" />
            <div className="absolute left-[57%] top-[18%] w-px h-[64%] bg-black/10 rotate-[-7deg]" />
            <div className="absolute left-[67%] top-[25%] w-px h-[50%] bg-black/10 rotate-[5deg]" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[8px] text-black/50">
                    {city}
                </span>

                <span className="mt-2 text-[10px] font-medium">
                    {title}
                </span>
            </div>
        </div>
    )
}


/* ============================================================= */
/* SHARED CLASSES */
/* ============================================================= */

const card = `
    min-h-[280px]
    border
    border-black/[0.09]
    rounded-[5px]
    bg-[#faf9f6]
    px-[13px]
    py-[13px]
`

const cardHeading = `
    text-[12px]
    font-semibold
    mb-[12px]
`

const cardParagraph = `
    mt-[11px]
    text-[9.5px]
    leading-[1.6]
    text-black/70
`


/* ============================================================= */
/* HELPERS */
/* ============================================================= */

function prettyCity(city: string) {
    if (!city) return ""

    return city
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

function Chevron() {
    return (
        <svg
            width="8"
            height="8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    )
}

function PinIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.7"
        >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.3" />
        </svg>
    )
}

function CalendarIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.6"
        >
            <rect x="3" y="5" width="18" height="16" rx="1" />
            <path d="M7 3v4M17 3v4M3 10h18" />
        </svg>
    )
}

function LayersIcon() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.5"
        >
            <path d="m12 3 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 16 9 5 9-5" />
        </svg>
    )
}

function Temple() {
    return (
        <svg
            width="23"
            height="23"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <path d="M4 11h24L16 4 4 11Z" />
            <path d="M6 14h20M5 25h22M3 28h26" />
            <path d="M8 14v11M13 14v11M19 14v11M24 14v11" />
        </svg>
    )
}

function Column() {
    return (
        <svg
            width="23"
            height="23"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <path d="M7 5h18M8 8h16M10 11h12" />
            <path d="M12 11v14M16 11v14M20 11v14" />
            <path d="M9 25h14M7 28h18" />
        </svg>
    )
}

function LargePin() {
    return (
        <svg
            width="23"
            height="23"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
        >
            <path d="M26 13c0 7-10 15-10 15S6 20 6 13a10 10 0 1 1 20 0Z" />
            <circle cx="16" cy="13" r="3" />
        </svg>
    )
}

function Bricks() {
    return (
        <svg
            width="23"
            height="23"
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

function SmallCalendar() {
    return (
        <svg
            width="23"
            height="23"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
        >
            <rect x="5" y="7" width="22" height="20" rx="1" />
            <path d="M10 4v6M22 4v6M5 12h22" />
            <path d="M12 19h8M12 22h5" />
        </svg>
    )
}

function Compass() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <circle cx="12" cy="12" r="9" />
            <path d="m15 9-2 5-5 2 2-5 5-2Z" />
        </svg>
    )
}

function Play() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="white"
        >
            <path d="m9 6 9 6-9 6V6Z" />
        </svg>
    )
}

function QuoteMark() {
    return (
        <svg
            width="31"
            height="27"
            viewBox="0 0 40 34"
            fill="#9a9079"
            className="mx-auto"
        >
            <path d="M4 19C4 10 9 5 17 3v5c-5 2-7 5-7 9h7v14H4V19Zm19 0c0-9 5-14 13-16v5c-5 2-7 5-7 9h7v14H23V19Z" />
        </svg>
    )
}

function Arrow() {
    return (
        <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}

function ArrowWhite() {
    return (
        <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.7"
        >
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}