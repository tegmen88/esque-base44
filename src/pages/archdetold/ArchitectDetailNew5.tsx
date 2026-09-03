import { useEffect, useRef } from "react"
import { Link, useParams } from "react-router-dom"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

import { architectProjects } from "../../ts/architectProjects.ts"


/* ============================================================= */
/* FONT HELPERS                                                   */
/* ============================================================= */

const didot = {
    fontFamily: '"GFS Didot", serif',
}

const spectral = {
    fontFamily: '"Spectral", serif',
}

const georgia = {
    fontFamily: "Georgia, serif",
}


/* ============================================================= */
/* MAIN                                                           */
/* ============================================================= */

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

            <div
                className="
                    mx-auto
                    max-w-[1120px]
                    px-5
                    pb-12
                    pt-5
                    sm:px-6
                    md:px-7
                "
            >

                {/* ===================================================== */}
                {/* BREADCRUMB                                            */}
                {/* ===================================================== */}

                <div
                    className="
                        mb-[24px]
                        flex
                        flex-wrap
                        items-center
                        gap-[7px]
                        text-[11px]
                        leading-none
                        text-[#77736d]
                    "
                    style={georgia}
                >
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
                        to={`/architecture?city=${encodeURIComponent(
                            data.city
                        )}`}
                        className="transition-opacity hover:opacity-50"
                    >
                        {prettyCity(data.city)}
                    </Link>

                    <BreadcrumbArrow />

                    <span className="text-[#46433e]">
                        {data.title}
                    </span>
                </div>


                {/* ===================================================== */}
                {/* MAIN GRID                                             */}
                {/* ===================================================== */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-[24px]
                        xl:grid-cols-[minmax(0,1fr)_210px]
                    "
                >

                    {/* ================================================= */}
                    {/* LEFT CONTENT                                      */}
                    {/* ================================================= */}

                    <div className="min-w-0">

                        {/* TITLE */}

                        <div
                            className="
                                text-[47px]
                                leading-[0.98]
                                tracking-[-0.045em]
                                sm:text-[54px]
                                md:text-[60px]
                            "
                            style={didot}
                        >
                            {data.title}
                        </div>


                        {/* SUBTITLE */}

                        {data.subtitle && (
                            <div
                                className="
                                    mt-[13px]
                                    text-[14px]
                                    font-medium
                                    leading-[1.4]
                                    text-[#33312d]
                                "
                                style={spectral}
                            >
                                {data.subtitle}
                            </div>
                        )}


                        {/* META */}

                        <div
                            className="
                                mt-[18px]
                                flex
                                flex-wrap
                                items-center
                                gap-[10px]
                                text-[11px]
                                text-[#67635d]
                            "
                            style={spectral}
                        >
                            <span className="flex items-center gap-[7px]">
                                <MetaPinIcon />
                                {data.location}
                            </span>

                            <span className="text-[#aaa59c]">
                                •
                            </span>

                            <span className="flex items-center gap-[7px]">
                                <MetaCalendarIcon />
                                {data.year}
                            </span>

                            <span className="text-[#aaa59c]">
                                •
                            </span>

                            <span className="flex items-center gap-[7px]">
                                <MetaLayersIcon />
                                Architecture Guide
                            </span>
                        </div>


                        {/* ================================================= */}
                        {/* HERO GRID                                         */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[22px]
                                grid
                                grid-cols-1
                                gap-[8px]
                                md:grid-cols-[minmax(0,2.72fr)_minmax(185px,.96fr)]
                            "
                        >

                            {/* BIG HERO */}

                            <div
                                className="
                                    h-[420px]
                                    overflow-hidden
                                    rounded-[5px]
                                    sm:h-[460px]
                                    md:h-[470px]
                                "
                            >
                                <img
                                    src={data.hero}
                                    alt={data.title}
                                    className="
                                        h-full
                                        w-full
                                        object-cover
                                    "
                                />
                            </div>


                            {/* DETAIL + MAP */}

                            <div
                                className="
                                    grid
                                    h-[470px]
                                    grid-rows-[230px_232px]
                                    gap-[8px]
                                "
                            >
                                <div className="overflow-hidden rounded-[5px]">
                                    <img
                                        src={
                                            data.detailImage ||
                                            imageText?.image ||
                                            data.hero
                                        }
                                        alt={`${data.title} detail`}
                                        className="
                                            h-full
                                            w-full
                                            object-cover
                                        "
                                    />
                                </div>

                                <MapboxPanel
                                    position={data.map}
                                    title={data.title}
                                />
                            </div>
                        </div>


                        {/* ================================================= */}
                        {/* INTRO                                              */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[28px]
                                max-w-[760px]
                                text-[13px]
                                leading-[1.7]
                                text-[#45413c]
                            "
                            style={spectral}
                        >
                            {data.intro}
                        </div>


                        {/* ================================================= */}
                        {/* EDITORIAL GRID — ROW 1                             */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[46px]
                                grid
                                grid-cols-1
                                gap-[10px]
                                md:grid-cols-3
                            "
                        >

                            {/* CARD 1 */}

                            {imageText && (
                                <ArticleCard
                                    title={imageText.title}
                                    image={imageText.image}
                                    text={imageText.text}
                                />
                            )}


                            {/* CARD 2 */}

                            {fullImage && (
                                <ArticleCard
                                    title={fullImage.title}
                                    image={fullImage.image}
                                    text={fullImage.caption}
                                />
                            )}


                            {/* CARD 3 */}

                            {twoImages && (
                                <div className={cardClass}>

                                    <div
                                        className={cardHeadingClass}
                                        style={georgia}
                                    >
                                        {twoImages.title}
                                    </div>


                                    <div
                                        className="
                                            grid
                                            h-[126px]
                                            shrink-0
                                            grid-cols-4
                                            gap-[2px]
                                            overflow-hidden
                                            rounded-[5px]
                                        "
                                    >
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
                                                        className="
                                                            h-full
                                                            w-full
                                                            object-cover
                                                        "
                                                    />
                                                )
                                            )}
                                    </div>


                                    <div
                                        className={cardTextClass}
                                        style={spectral}
                                    >
                                        {twoImages.caption}
                                    </div>


                                    <CardLink />
                                </div>
                            )}
                        </div>


                        {/* ================================================= */}
                        {/* EDITORIAL GRID — ROW 2                             */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[10px]
                                grid
                                grid-cols-1
                                gap-[10px]
                                md:grid-cols-3
                            "
                        >

                            {/* VIDEO */}

                            {video && (
                                <div className={cardClass}>

                                    <div
                                        className={cardHeadingClass}
                                        style={georgia}
                                    >
                                        Experience {prettyCity(data.city)}
                                    </div>


                                    <div
                                        className="
                                            relative
                                            h-[126px]
                                            shrink-0
                                            overflow-hidden
                                            rounded-[5px]
                                            bg-black
                                        "
                                    >
                                        {video.url ? (
                                            <video
                                                src={video.url}
                                                playsInline
                                                preload="metadata"
                                                className="
                                                    h-full
                                                    w-full
                                                    object-cover
                                                "
                                            />
                                        ) : (
                                            <img
                                                src={
                                                    imageText?.image ||
                                                    data.hero
                                                }
                                                alt=""
                                                className="
                                                    h-full
                                                    w-full
                                                    object-cover
                                                "
                                            />
                                        )}


                                        {/* CUSTOM PLAY BUTTON */}

                                        <a
                                            href={video.url || undefined}
                                            target={
                                                video.url
                                                    ? "_blank"
                                                    : undefined
                                            }
                                            rel="noreferrer"
                                            className="
                                                absolute
                                                inset-0
                                                flex
                                                items-center
                                                justify-center
                                            "
                                            aria-label="Play video"
                                        >
                                            <span
                                                className="
                                                    flex
                                                    h-[47px]
                                                    w-[47px]
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    border
                                                    border-white
                                                    bg-black/25
                                                "
                                            >
                                                <PlayIcon />
                                            </span>
                                        </a>
                                    </div>


                                    <div
                                        className={cardTextClass}
                                        style={spectral}
                                    >
                                        {video.caption}
                                    </div>


                                    <a
                                        href={video.url || undefined}
                                        target={
                                            video.url
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel="noreferrer"
                                        className="
                                            mt-auto
                                            inline-flex
                                            w-fit
                                            items-center
                                            gap-[7px]
                                            pt-[8px]
                                            text-[10px]
                                            font-semibold
                                            transition-opacity
                                            hover:opacity-50
                                        "
                                        style={georgia}
                                    >
                                        Watch the full video
                                        <ArrowIcon />
                                    </a>
                                </div>
                            )}


                            {/* QUOTE */}

                            {quote && (
                                <div
                                    className="
                                        flex
                                        h-[280px]
                                        flex-col
                                        items-center
                                        justify-center
                                        rounded-[6px]
                                        border
                                        border-[#dedbd5]
                                        bg-[#f5f3ee]
                                        px-[25px]
                                        text-center
                                    "
                                >
                                    <QuoteIcon />

                                    <div
                                        className="
                                            mx-auto
                                            mt-[10px]
                                            max-w-[205px]
                                            text-[20px]
                                            leading-[1.34]
                                            tracking-[-0.015em]
                                            text-[#181816]
                                        "
                                        style={didot}
                                    >
                                        {quote.text}
                                    </div>
                                </div>
                            )}


                            {/* MAGAZINE */}

                            {magazine && (
                                <div className={cardClass}>

                                    <div
                                        className={cardHeadingClass}
                                        style={georgia}
                                    >
                                        Architecture Magazine
                                    </div>


                                    <div
                                        className="
                                            grid
                                            grid-cols-[101px_minmax(0,1fr)]
                                            items-start
                                            gap-[14px]
                                        "
                                    >

                                        {/* COVER */}

                                        <div
                                            className="
                                                relative
                                                h-[145px]
                                                overflow-hidden
                                                rounded-[3px]
                                                bg-[#eeeeea]
                                            "
                                        >
                                            <img
                                                src={
                                                    data.magazineCover ||
                                                    data.hero
                                                }
                                                alt={`${data.title} magazine`}
                                                className="
                                                    h-full
                                                    w-full
                                                    object-cover
                                                "
                                            />

                                            <div
                                                className="
                                                    absolute
                                                    inset-x-0
                                                    top-0
                                                    bg-white/90
                                                    py-[7px]
                                                    text-center
                                                    text-[8px]
                                                    tracking-[0.10em]
                                                "
                                                style={georgia}
                                            >
                                                ARCHTESQUE
                                            </div>
                                        </div>


                                        {/* MAGAZINE TEXT */}

                                        <div
                                            className="
                                                flex
                                                min-h-[145px]
                                                min-w-0
                                                flex-col
                                            "
                                        >
                                            <div
                                                className="
                                                    text-[10px]
                                                    leading-[1.58]
                                                    text-[#45413c]
                                                "
                                                style={spectral}
                                            >
                                                A deeper look at the
                                                architecture, history and
                                                urban structure of{" "}
                                                {data.title}.
                                            </div>


                                            {magazine.archUrl && (
                                                <a
                                                    href={
                                                        magazine.archUrl
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="
                                                        mt-auto
                                                        inline-flex
                                                        w-fit
                                                        items-center
                                                        gap-[5px]
                                                        whitespace-nowrap
                                                        rounded-[3px]
                                                        bg-[#171715]
                                                        px-[10px]
                                                        py-[8px]
                                                        text-[8.5px]
                                                        font-medium
                                                        text-white
                                                        transition-opacity
                                                        hover:opacity-80
                                                    "
                                                    style={georgia}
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


                    {/* ================================================= */}
                    {/* SIDEBAR                                           */}
                    {/* ================================================= */}

                    <div
                        className="
                            self-start
                            border-l
                            border-[#e5e2dc]
                            pl-[20px]
                        "
                    >

                        {/* PERIOD */}

                        <SidebarItem
                            icon={<PeriodIcon />}
                            title="Period"
                        >
                            <div className="font-medium text-[#242421]">
                                {data.period}
                            </div>

                            {data.periodDescription && (
                                <div className="mt-[11px]">
                                    {data.periodDescription}
                                </div>
                            )}
                        </SidebarItem>


                        {/* STYLES */}

                        <SidebarItem
                            icon={<StyleIcon />}
                            title="Styles"
                        >
                            <div>
                                {data.styles}
                            </div>
                        </SidebarItem>


                        {/* CITY */}

                        <SidebarItem
                            icon={<SidebarPinIcon />}
                            title="City"
                        >
                            <div>
                                {prettyCity(data.city)}
                            </div>
                        </SidebarItem>


                        {/* MATERIALS */}

                        <SidebarItem
                            icon={<MaterialsIcon />}
                            title="Typical materials"
                        >
                            <div>
                                {data.materials}
                            </div>
                        </SidebarItem>


                        {/* BEST TIME */}

                        <SidebarItem
                            icon={<BestTimeIcon />}
                            title="Best time to visit"
                            last
                        >
                            <div>
                                {data.bestTime}
                            </div>
                        </SidebarItem>


                        {/* ARCHITECTURE NOTES */}

                        <div
                            className="
                                mt-[18px]
                                rounded-[6px]
                                bg-[#f5f3ee]
                                px-[16px]
                                py-[17px]
                            "
                        >
                            <div
                                className="
                                    text-[11px]
                                    font-semibold
                                    leading-[1.2]
                                    text-[#1b1b19]
                                "
                                style={georgia}
                            >
                                Architecture notes
                            </div>


                            <div
                                className="
                                    mt-[12px]
                                    text-[10px]
                                    leading-[1.65]
                                    text-[#45433f]
                                "
                                style={spectral}
                            >
                                {data.architectureNotes}
                            </div>


                            <a
                                href="#architecture-cards"
                                className="
                                    mt-[14px]
                                    inline-flex
                                    items-center
                                    gap-[7px]
                                    text-[10px]
                                    font-semibold
                                    transition-opacity
                                    hover:opacity-50
                                "
                                style={georgia}
                            >
                                Read more
                                <ArrowIcon />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


/* ============================================================= */
/* MAPBOX                                                         */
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

        if (
            !containerRef.current ||
            !token ||
            !position
        ) {
            return
        }

        mapboxgl.accessToken = token

        const map = new mapboxgl.Map({
            container: containerRef.current,

            style:
                "mapbox://styles/mapbox/light-v11",

            center: [
                position.lng,
                position.lat,
            ],

            zoom:
            position.zoom,

            attributionControl:
                false,

            interactive:
                true,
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
            .setLngLat([
                position.lng,
                position.lat,
            ])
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
        <div
            className="
                relative
                h-full
                overflow-hidden
                rounded-[5px]
                bg-[#e4eef0]
            "
        >
            <div
                ref={containerRef}
                className="absolute inset-0"
            />


            {!import.meta.env.VITE_MAPBOX_TOKEN && (
                <div
                    className="
                        absolute
                        inset-0
                        flex
                        items-center
                        justify-center
                        bg-[#e4eef0]
                        px-5
                        text-center
                        text-[10px]
                        text-[#555]
                    "
                    style={georgia}
                >
                    Add VITE_MAPBOX_TOKEN to your .env
                </div>
            )}


            {!position && (
                <div
                    className="
                        absolute
                        inset-0
                        flex
                        items-center
                        justify-center
                        bg-[#e4eef0]
                        px-5
                        text-center
                        text-[10px]
                        text-[#555]
                    "
                    style={georgia}
                >
                    Map coordinates missing
                </div>
            )}
        </div>
    )
}


/* ============================================================= */
/* ARTICLE CARD                                                   */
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

            <div
                className={cardHeadingClass}
                style={georgia}
            >
                {title}
            </div>


            <div
                className="
                    h-[126px]
                    shrink-0
                    overflow-hidden
                    rounded-[5px]
                "
            >
                <img
                    src={image}
                    alt={title}
                    className="
                        h-full
                        w-full
                        object-cover
                    "
                />
            </div>


            <div
                className={cardTextClass}
                style={spectral}
            >
                {text}
            </div>


            <CardLink />
        </div>
    )
}


/* ============================================================= */
/* CARD LINK                                                      */
/* ============================================================= */

function CardLink() {
    return (
        <a
            href="#architecture-cards"
            className="
                mt-auto
                inline-flex
                w-fit
                items-center
                gap-[7px]
                pt-[8px]
                text-[10px]
                font-semibold
                transition-opacity
                hover:opacity-50
            "
            style={georgia}
        >
            Read more
            <ArrowIcon />
        </a>
    )
}


/* ============================================================= */
/* SIDEBAR ITEM                                                   */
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
        <div
            className={`
                py-[17px]
                ${
                last
                    ? ""
                    : "border-b border-[#e5e2dc]"
            }
            `}
        >
            <div
                className="
                    grid
                    grid-cols-[26px_minmax(0,1fr)]
                    items-start
                    gap-[11px]
                "
            >

                {/* ICON */}

                <div
                    className="
                        flex
                        h-[26px]
                        items-start
                        justify-center
                        text-[#9b927e]
                    "
                >
                    {icon}
                </div>


                {/* CONTENT */}

                <div className="min-w-0 pt-[1px]">

                    <div
                        className="
                            text-[10.5px]
                            font-semibold
                            leading-[1.2]
                            text-[#1b1b19]
                        "
                        style={georgia}
                    >
                        {title}
                    </div>


                    <div
                        className="
                            mt-[10px]
                            text-[10px]
                            leading-[1.65]
                            text-[#45433f]
                        "
                        style={spectral}
                    >
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}


/* ============================================================= */
/* CARD CLASSES                                                   */
/* ============================================================= */

const cardClass = `
    flex
    h-[280px]
    min-w-0
    flex-col
    overflow-hidden
    rounded-[6px]
    border
    border-[#dedbd5]
    bg-white
    p-[13px]
`

const cardHeadingClass = `
    mb-[12px]
    shrink-0
    text-[11.5px]
    font-semibold
    leading-[1.2]
    text-[#191917]
`

const cardTextClass = `
    mt-[11px]
    text-[9.5px]
    leading-[1.58]
    text-[#45433f]
`


/* ============================================================= */
/* HELPERS                                                        */
/* ============================================================= */

function prettyCity(value: string) {
    if (!value) {
        return ""
    }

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
/* ICONS                                                          */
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

            <path
                d="
                    M10 6v7
                    M21 6v7
                    M7 13v7
                    M18 13v7
                    M25 13v7
                    M11 20v6
                    M22 20v6
                "
            />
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
            width="29"
            height="25"
            viewBox="0 0 40 34"
            fill="#9a9079"
        >
            <path
                d="
                    M4 19
                    C4 10 9 5 17 3
                    v5
                    c-5 2-7 5-7 9
                    h7
                    v14
                    H4
                    V19Zm19 0
                    c0-9 5-14 13-16
                    v5
                    c-5 2-7 5-7 9
                    h7
                    v14
                    H23
                    V19Z
                "
            />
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