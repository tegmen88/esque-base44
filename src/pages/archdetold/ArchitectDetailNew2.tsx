import { useParams } from "react-router-dom"
import { architectProjects } from "../../ts/architectProjects.ts"

export default function ArchitectDetail() {
    const { project } = useParams<{ project: string }>()

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f7f5ef]">
                Project not found
            </div>
        )
    }

    const data = architectProjects[
        project as keyof typeof architectProjects
        ] as any

    if (!data) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f7f5ef]">
                Project not found
            </div>
        )
    }

    /*
     * ---------------------------------------------------------
     * EXISTING ARTICLE SECTIONS
     * ---------------------------------------------------------
     */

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

    /*
     * ---------------------------------------------------------
     * FALLBACK / OPTIONAL DATA
     * ---------------------------------------------------------
     */

    const subtitle =
        data.subtitle ||
        `An architectural study of ${data.location}`

    const period =
        data.period ||
        data.year ||
        "Contemporary"

    const styles =
        data.styles ||
        "Architecture, urban form, local tradition"

    const materials =
        data.materials ||
        "Stone, plaster, wood, glass and local materials"

    const bestTime =
        data.bestTime ||
        "April – October"

    const architectureNotes =
        data.architectureNotes ||
        data.intro

    /*
     * ---------------------------------------------------------
     * GALLERY IMAGES
     * ---------------------------------------------------------
     */

    const galleryImages = [
        imageText?.image,
        fullImage?.image,
        ...(twoImages?.images || []),
        data.hero,
    ].filter(Boolean)

    /*
     * ---------------------------------------------------------
     * HERO SIDE IMAGES
     * ---------------------------------------------------------
     */

    const detailImage =
        data.detailImage ||
        imageText?.image ||
        galleryImages[1] ||
        data.hero

    const mapImage =
        data.mapImage || null

    return (
        <div className="min-h-screen bg-[#f7f5ef] text-[#171712]">

            {/* ================================================= */}
            {/* TOP NAVIGATION                                    */}
            {/* ================================================= */}

            <header className="border-b border-black/[0.09] bg-[#f7f5ef]">
                <div
                    className="
                        max-w-[1560px]
                        mx-auto
                        h-[96px]
                        px-6
                        md:px-10
                        lg:px-14
                        flex
                        items-center
                        justify-between
                    "
                >
                    {/* BRAND */}

                    <a
                        href="/public"
                        className="
                            text-[20px]
                            sm:text-[23px]
                            tracking-[0.13em]
                            font-light
                            whitespace-nowrap
                        "
                    >
                        ARCHTESQUE
                        <span className="ml-3 text-[10px] align-middle">
                            •
                        </span>
                    </a>

                    {/* DESKTOP NAV */}

                    <nav
                        className="
                            hidden
                            lg:flex
                            items-center
                            gap-[58px]
                            text-[14px]
                            font-medium
                        "
                    >
                        <a
                            href="/destinations"
                            className="hover:opacity-50 transition"
                        >
                            Destinations
                        </a>

                        <a
                            href="/architecture"
                            className="hover:opacity-50 transition"
                        >
                            Architecture
                        </a>

                        <a
                            href="/guides"
                            className="hover:opacity-50 transition"
                        >
                            Guides
                        </a>

                        <a
                            href="/map"
                            className="hover:opacity-50 transition"
                        >
                            Map
                        </a>

                        <a
                            href="/magazine"
                            className="hover:opacity-50 transition"
                        >
                            Magazine
                        </a>

                        <a
                            href="/about"
                            className="hover:opacity-50 transition"
                        >
                            About
                        </a>
                    </nav>

                    {/* RIGHT ICONS */}

                    <div className="flex items-center gap-6">
                        <button
                            aria-label="Dark mode"
                            className="hover:opacity-50 transition"
                        >
                            <MoonIcon />
                        </button>

                        <button
                            aria-label="Search"
                            className="hover:opacity-50 transition"
                        >
                            <SearchIcon />
                        </button>
                    </div>
                </div>
            </header>


            {/* ================================================= */}
            {/* MAIN                                             */}
            {/* ================================================= */}

            <main
                className="
                    max-w-[1560px]
                    mx-auto
                    px-6
                    md:px-10
                    lg:px-14
                    pt-9
                    pb-20
                "
            >

                {/* ================================================= */}
                {/* BREADCRUMB                                        */}
                {/* ================================================= */}

                <div
                    className="
                        flex
                        flex-wrap
                        items-center
                        gap-2
                        text-[12px]
                        md:text-[13px]
                        text-black/45
                        mb-8
                    "
                >
                    <a href="/public">Home</a>

                    <ChevronIcon />

                    <a href="/destinations">
                        Destinations
                    </a>

                    <ChevronIcon />

                    <span>
                        {prettyCity(data.city)}
                    </span>

                    <ChevronIcon />

                    <span className="text-black/70">
                        {data.title}
                    </span>
                </div>


                {/* ================================================= */}
                {/* PAGE GRID                                         */}
                {/* ================================================= */}

                <div
                    className="
                        grid
                        grid-cols-1
                        xl:grid-cols-[minmax(0,1fr)_300px]
                        gap-9
                        xl:gap-11
                    "
                >

                    {/* ================================================= */}
                    {/* LEFT MAIN CONTENT                                 */}
                    {/* ================================================= */}

                    <div>

                        {/* TITLE */}

                        <h1
                            className="
                                font-serif
                                text-[48px]
                                sm:text-[58px]
                                md:text-[70px]
                                lg:text-[76px]
                                leading-[0.98]
                                tracking-[-0.045em]
                            "
                        >
                            {data.title}
                        </h1>


                        {/* SUBTITLE */}

                        <p
                            className="
                                mt-6
                                text-[17px]
                                md:text-[18px]
                                text-black/75
                            "
                        >
                            {subtitle}
                        </p>


                        {/* META */}

                        <div
                            className="
                                mt-7
                                flex
                                flex-wrap
                                items-center
                                gap-x-4
                                gap-y-3
                                text-[13px]
                                text-black/55
                            "
                        >
                            <div className="flex items-center gap-2">
                                <LocationIcon />
                                <span>{data.location}</span>
                            </div>

                            <span className="text-black/20">
                                •
                            </span>

                            <div className="flex items-center gap-2">
                                <CalendarIcon />
                                <span>{data.year}</span>
                            </div>

                            <span className="text-black/20">
                                •
                            </span>

                            <div className="flex items-center gap-2">
                                <LayersIcon />
                                <span>
                                    Architecture Guide
                                </span>
                            </div>
                        </div>


                        {/* ================================================= */}
                        {/* HERO IMAGE GRID                                    */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-9
                                grid
                                grid-cols-1
                                lg:grid-cols-[minmax(0,2.35fr)_minmax(220px,.88fr)]
                                gap-[10px]
                            "
                        >

                            {/* MAIN HERO */}

                            <div
                                className="
                                    overflow-hidden
                                    rounded-[7px]
                                    bg-[#e7e4dd]
                                "
                            >
                                <img
                                    src={data.hero}
                                    alt={data.title}
                                    className="
                                        w-full
                                        h-[480px]
                                        sm:h-[570px]
                                        md:h-[650px]
                                        object-cover
                                    "
                                />
                            </div>


                            {/* TWO SMALLER IMAGES */}

                            <div
                                className="
                                    grid
                                    grid-rows-2
                                    gap-[10px]
                                    min-h-[500px]
                                    md:min-h-[650px]
                                "
                            >

                                {/* DETAIL IMAGE */}

                                <div
                                    className="
                                        overflow-hidden
                                        rounded-[7px]
                                        bg-[#e7e4dd]
                                    "
                                >
                                    <img
                                        src={detailImage}
                                        alt={`${data.title} architectural detail`}
                                        className="
                                            w-full
                                            h-full
                                            object-cover
                                        "
                                    />
                                </div>


                                {/* MAP */}

                                <div
                                    className="
                                        relative
                                        overflow-hidden
                                        rounded-[7px]
                                        bg-[#dce8e8]
                                    "
                                >
                                    {mapImage ? (
                                        <img
                                            src={mapImage}
                                            alt={`${data.title} map`}
                                            className="
                                                w-full
                                                h-full
                                                object-cover
                                            "
                                        />
                                    ) : (
                                        <ArchitectureMap
                                            title={data.title}
                                            city={prettyCity(data.city)}
                                        />
                                    )}

                                    <div
                                        className="
                                            absolute
                                            bottom-4
                                            left-4
                                            w-9
                                            h-9
                                            bg-[#f7f5ef]/90
                                            rounded-full
                                            border
                                            border-black/15
                                            flex
                                            items-center
                                            justify-center
                                        "
                                    >
                                        <CompassIcon />
                                    </div>
                                </div>
                            </div>
                        </div>


                        {/* ================================================= */}
                        {/* INTRO                                             */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-9
                                max-w-[940px]
                            "
                        >
                            <p
                                className="
                                    text-[16px]
                                    sm:text-[17px]
                                    leading-[1.65]
                                    text-black/78
                                "
                            >
                                {data.intro}
                            </p>
                        </div>


                        {/* ================================================= */}
                        {/* FIRST THREE CARDS                                 */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[72px]
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                xl:grid-cols-3
                                gap-[18px]
                            "
                        >

                            {/* CARD 1 */}

                            {imageText && (
                                <EditorialCard
                                    title={
                                        imageText.title ||
                                        getImageTextTitle(data)
                                    }
                                    image={imageText.image}
                                    text={imageText.text}
                                />
                            )}


                            {/* CARD 2 */}

                            {fullImage && (
                                <EditorialCard
                                    title={
                                        fullImage.title ||
                                        getFullImageTitle(data)
                                    }
                                    image={fullImage.image}
                                    text={fullImage.caption}
                                />
                            )}


                            {/* CARD 3 - COLLAGE */}

                            {twoImages && (
                                <div className={cardClass}>
                                    <h2 className={cardTitleClass}>
                                        {twoImages.title ||
                                            "Architectural layers"}
                                    </h2>

                                    <div
                                        className="
                                            grid
                                            grid-cols-4
                                            gap-[3px]
                                            rounded-[5px]
                                            overflow-hidden
                                            bg-[#e4e0d7]
                                        "
                                    >
                                        {twoImages.images
                                            ?.slice(0, 4)
                                            .map(
                                                (
                                                    image: string,
                                                    index: number
                                                ) => (
                                                    <img
                                                        key={index}
                                                        src={image}
                                                        alt={`${data.title} detail ${index + 1}`}
                                                        className="
                                                            w-full
                                                            h-[180px]
                                                            object-cover
                                                        "
                                                    />
                                                )
                                            )}
                                    </div>

                                    <p className={cardTextClass}>
                                        {twoImages.caption}
                                    </p>

                                    <ReadMore />
                                </div>
                            )}
                        </div>


                        {/* ================================================= */}
                        {/* SECOND THREE CARDS                                */}
                        {/* ================================================= */}

                        <div
                            className="
                                mt-[18px]
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                xl:grid-cols-3
                                gap-[18px]
                            "
                        >

                            {/* VIDEO */}

                            {video && (
                                <div className={cardClass}>
                                    <h2 className={cardTitleClass}>
                                        Experience{" "}
                                        {prettyCity(data.city)}
                                    </h2>

                                    <div
                                        className="
                                            relative
                                            overflow-hidden
                                            rounded-[5px]
                                            bg-black
                                            aspect-[16/9]
                                        "
                                    >
                                        {video.url ? (
                                            <video
                                                src={video.url}
                                                muted
                                                playsInline
                                                controls
                                                className="
                                                    w-full
                                                    h-full
                                                    object-cover
                                                "
                                            />
                                        ) : (
                                            <img
                                                src={
                                                    galleryImages[0] ||
                                                    data.hero
                                                }
                                                alt={data.title}
                                                className="
                                                    w-full
                                                    h-full
                                                    object-cover
                                                "
                                            />
                                        )}

                                        {!video.url && (
                                            <div
                                                className="
                                                    absolute
                                                    inset-0
                                                    flex
                                                    items-center
                                                    justify-center
                                                "
                                            >
                                                <div
                                                    className="
                                                        w-[66px]
                                                        h-[66px]
                                                        rounded-full
                                                        border
                                                        border-white
                                                        bg-black/15
                                                        backdrop-blur-[2px]
                                                        flex
                                                        items-center
                                                        justify-center
                                                    "
                                                >
                                                    <PlayIcon />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <p className={cardTextClass}>
                                        {video.caption}
                                    </p>

                                    <div
                                        className="
                                            mt-5
                                            flex
                                            items-center
                                            gap-2
                                            text-[13px]
                                            font-semibold
                                        "
                                    >
                                        Watch the full video

                                        <ArrowIcon />
                                    </div>
                                </div>
                            )}


                            {/* QUOTE */}

                            {quote && (
                                <div
                                    className="
                                        border
                                        border-black/[0.10]
                                        rounded-[7px]
                                        bg-[#eeebe4]
                                        min-h-[390px]
                                        px-8
                                        py-8
                                        flex
                                        items-center
                                        justify-center
                                        text-center
                                    "
                                >
                                    <div>
                                        <QuoteIcon />

                                        <blockquote
                                            className="
                                                mt-4
                                                font-serif
                                                text-[27px]
                                                md:text-[30px]
                                                leading-[1.35]
                                                tracking-[-0.02em]
                                            "
                                        >
                                            {quote.text}
                                        </blockquote>
                                    </div>
                                </div>
                            )}


                            {/* MAGAZINE */}

                            {magazine && (
                                <div className={cardClass}>
                                    <h2 className={cardTitleClass}>
                                        Architecture Magazine
                                    </h2>

                                    <div
                                        className="
                                            mt-5
                                            grid
                                            grid-cols-[120px_1fr]
                                            gap-5
                                            items-start
                                        "
                                    >
                                        {/* MAG COVER */}

                                        <div
                                            className="
                                                relative
                                                aspect-[3/4]
                                                overflow-hidden
                                                rounded-[4px]
                                                bg-[#ddd8cd]
                                            "
                                        >
                                            <img
                                                src={
                                                    data.magazineCover ||
                                                    data.hero
                                                }
                                                alt={`${data.title} magazine`}
                                                className="
                                                    w-full
                                                    h-full
                                                    object-cover
                                                "
                                            />

                                            <div
                                                className="
                                                    absolute
                                                    inset-x-0
                                                    top-0
                                                    px-2
                                                    py-3
                                                    text-center
                                                    text-[10px]
                                                    tracking-[0.12em]
                                                    bg-[#f7f5ef]/85
                                                "
                                            >
                                                ARCHTESQUE
                                            </div>
                                        </div>


                                        {/* MAG TEXT */}

                                        <div>
                                            <p
                                                className="
                                                    text-[13px]
                                                    leading-[1.55]
                                                    text-black/70
                                                "
                                            >
                                                A deeper look at the
                                                architecture, history
                                                and urban structure of{" "}
                                                {data.title}.
                                            </p>

                                            {magazine.archUrl && (
                                                <a
                                                    href={
                                                        magazine.archUrl
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="
                                                        inline-flex
                                                        items-center
                                                        gap-2
                                                        mt-7
                                                        bg-[#191917]
                                                        text-white
                                                        rounded-[4px]
                                                        px-4
                                                        py-3
                                                        text-[12px]
                                                        font-medium
                                                    "
                                                >
                                                    Read the magazine

                                                    <ArrowWhiteIcon />
                                                </a>
                                            )}

                                            {!magazine.archUrl && (
                                                <button
                                                    className="
                                                        inline-flex
                                                        items-center
                                                        gap-2
                                                        mt-7
                                                        bg-[#191917]
                                                        text-white
                                                        rounded-[4px]
                                                        px-4
                                                        py-3
                                                        text-[12px]
                                                        font-medium
                                                    "
                                                >
                                                    Read the magazine

                                                    <ArrowWhiteIcon />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>


                    {/* ================================================= */}
                    {/* RIGHT SIDEBAR                                     */}
                    {/* ================================================= */}

                    <aside
                        className="
                            xl:border-l
                            xl:border-black/[0.10]
                            xl:pl-8
                            mt-4
                            xl:mt-0
                        "
                    >

                        {/* PERIOD */}

                        <SideSection
                            icon={<TempleIcon />}
                            title="Period"
                        >
                            <strong className="font-medium">
                                {period}
                            </strong>

                            {data.periodDescription && (
                                <p className="mt-4">
                                    {data.periodDescription}
                                </p>
                            )}
                        </SideSection>


                        {/* STYLES */}

                        <SideSection
                            icon={<ColumnIcon />}
                            title="Styles"
                        >
                            <p>
                                {styles}
                            </p>
                        </SideSection>


                        {/* CITY */}

                        <SideSection
                            icon={<LocationLargeIcon />}
                            title="City"
                        >
                            <p>
                                {prettyCity(data.city)}
                            </p>
                        </SideSection>


                        {/* MATERIAL */}

                        <SideSection
                            icon={<BrickIcon />}
                            title="Typical materials"
                        >
                            <p>
                                {materials}
                            </p>
                        </SideSection>


                        {/* VISIT */}

                        <SideSection
                            icon={<VisitIcon />}
                            title="Best time to visit"
                            last
                        >
                            <p>
                                {bestTime}
                            </p>
                        </SideSection>


                        {/* ARCH NOTES */}

                        <div
                            className="
                                mt-8
                                bg-[#efede6]
                                rounded-[7px]
                                px-6
                                py-6
                            "
                        >
                            <h3
                                className="
                                    text-[17px]
                                    font-semibold
                                "
                            >
                                Architecture notes
                            </h3>

                            <p
                                className="
                                    mt-4
                                    text-[13px]
                                    leading-[1.7]
                                    text-black/72
                                "
                            >
                                {architectureNotes}
                            </p>

                            <ReadMore />
                        </div>
                    </aside>
                </div>


                {/* ================================================= */}
                {/* GALLERY                                           */}
                {/* ================================================= */}

                {galleryImages.length > 0 && (
                    <section
                        className="
                            mt-[30px]
                            border
                            border-black/[0.10]
                            rounded-[7px]
                            bg-[#faf9f5]
                            px-5
                            py-5
                            md:px-6
                            md:py-6
                        "
                    >
                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                gap-5
                                mb-5
                            "
                        >
                            <h2
                                className="
                                    text-[18px]
                                    font-semibold
                                "
                            >
                                Explore{" "}
                                {prettyCity(data.city)}
                            </h2>

                            <button
                                className="
                                    flex
                                    items-center
                                    gap-2
                                    text-[12px]
                                    font-semibold
                                    whitespace-nowrap
                                "
                            >
                                View all photos

                                <ArrowIcon />
                            </button>
                        </div>

                        <div
                            className="
                                grid
                                grid-cols-2
                                sm:grid-cols-4
                                lg:grid-cols-8
                                gap-4
                            "
                        >
                            {galleryImages
                                .slice(0, 8)
                                .map(
                                    (
                                        image: string,
                                        index: number
                                    ) => (
                                        <div
                                            key={`${image}-${index}`}
                                            className="
                                                overflow-hidden
                                                rounded-[4px]
                                                bg-[#e5e1d8]
                                            "
                                        >
                                            <img
                                                src={image}
                                                alt={`${data.title} gallery ${index + 1}`}
                                                className="
                                                    w-full
                                                    aspect-[4/5]
                                                    object-cover
                                                    transition
                                                    duration-500
                                                    hover:scale-[1.025]
                                                "
                                            />
                                        </div>
                                    )
                                )}
                        </div>
                    </section>
                )}
            </main>
        </div>
    )
}


/* ============================================================= */
/* CARD COMPONENT                                                  */
/* ============================================================= */

function EditorialCard({
                           title,
                           image,
                           text,
                       }: {
    title: string
    image?: string
    text?: string
}) {
    return (
        <div className={cardClass}>
            <h2 className={cardTitleClass}>
                {title}
            </h2>

            {image && (
                <div
                    className="
                        overflow-hidden
                        rounded-[5px]
                        bg-[#e4e1da]
                    "
                >
                    <img
                        src={image}
                        alt={title}
                        className="
                            w-full
                            h-[220px]
                            object-cover
                        "
                    />
                </div>
            )}

            {text && (
                <p className={cardTextClass}>
                    {text}
                </p>
            )}

            <ReadMore />
        </div>
    )
}


/* ============================================================= */
/* SIDE SECTION                                                    */
/* ============================================================= */

function SideSection({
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
                py-6
                ${last
                ? ""
                : "border-b border-black/[0.10]"
            }
            `}
        >
            <div
                className="
                    grid
                    grid-cols-[34px_1fr]
                    gap-3
                "
            >
                <div
                    className="
                        text-[#9a9079]
                        pt-[1px]
                    "
                >
                    {icon}
                </div>

                <div>
                    <h3
                        className="
                            text-[13px]
                            font-semibold
                            mb-3
                        "
                    >
                        {title}
                    </h3>

                    <div
                        className="
                            text-[12.5px]
                            leading-[1.7]
                            text-black/70
                        "
                    >
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}


/* ============================================================= */
/* READ MORE                                                       */
/* ============================================================= */

function ReadMore() {
    return (
        <div
            className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-[12.5px]
                font-semibold
            "
        >
            Read more

            <ArrowIcon />
        </div>
    )
}


/* ============================================================= */
/* MAP PLACEHOLDER                                                 */
/* ============================================================= */

function ArchitectureMap({
                             title,
                             city,
                         }: {
    title: string
    city: string
}) {
    return (
        <div
            className="
                relative
                w-full
                h-full
                min-h-[280px]
                bg-[#dce8e8]
                overflow-hidden
            "
        >
            {/* water */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[#d9e6e7]
                "
            />

            {/* island */}

            <div
                className="
                    absolute
                    left-[17%]
                    top-[10%]
                    w-[68%]
                    h-[80%]
                    rounded-[48%_52%_45%_55%/38%_42%_58%_62%]
                    bg-[#eeeae0]
                    border
                    border-black/[0.05]
                    rotate-[-8deg]
                "
            />

            {/* street lines */}

            <div
                className="
                    absolute
                    left-[28%]
                    top-[28%]
                    w-[45%]
                    h-px
                    bg-black/10
                    rotate-[12deg]
                "
            />

            <div
                className="
                    absolute
                    left-[25%]
                    top-[43%]
                    w-[52%]
                    h-px
                    bg-black/10
                    rotate-[-9deg]
                "
            />

            <div
                className="
                    absolute
                    left-[35%]
                    top-[60%]
                    w-[40%]
                    h-px
                    bg-black/10
                    rotate-[16deg]
                "
            />

            <div
                className="
                    absolute
                    left-[45%]
                    top-[18%]
                    h-[62%]
                    w-px
                    bg-black/10
                    rotate-[8deg]
                "
            />

            <div
                className="
                    absolute
                    left-[60%]
                    top-[23%]
                    h-[54%]
                    w-px
                    bg-black/10
                    rotate-[-5deg]
                "
            />

            {/* labels */}

            <div
                className="
                    absolute
                    inset-0
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                    px-5
                "
            >
                <span
                    className="
                        text-[11px]
                        text-black/60
                    "
                >
                    {city}
                </span>

                <span
                    className="
                        mt-3
                        font-serif
                        text-[17px]
                        leading-tight
                    "
                >
                    {title}
                </span>
            </div>
        </div>
    )
}


/* ============================================================= */
/* HELPERS                                                         */
/* ============================================================= */

const cardClass = `
    border
    border-black/[0.10]
    rounded-[7px]
    bg-[#faf9f5]
    px-4
    py-4
    min-h-[390px]
`

const cardTitleClass = `
    text-[17px]
    font-semibold
    mb-4
`

const cardTextClass = `
    mt-4
    text-[12.5px]
    leading-[1.65]
    text-black/70
`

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

function getImageTextTitle(data: any) {
    if (
        data.city === "stockholm" &&
        data.title
            ?.toLowerCase()
            .includes("old town")
    ) {
        return "Österlånggatan & Västerlånggatan"
    }

    return "Architecture & place"
}

function getFullImageTitle(data: any) {
    if (
        data.city === "stockholm" &&
        data.title
            ?.toLowerCase()
            .includes("old town")
    ) {
        return "Stortorget – the historic heart"
    }

    return "The architectural setting"
}


/* ============================================================= */
/* SVG ICONS                                                       */
/* ============================================================= */

function SearchIcon() {
    return (
        <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
        >
            <circle
                cx="11"
                cy="11"
                r="7"
            />
            <path d="M20 20L16.5 16.5" />
        </svg>
    )
}

function MoonIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
        >
            <path d="M20.5 14.5A8 8 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        </svg>
    )
}

function ChevronIcon() {
    return (
        <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    )
}

function LocationIcon() {
    return (
        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.7"
        >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle
                cx="12"
                cy="10"
                r="2.3"
            />
        </svg>
    )
}

function CalendarIcon() {
    return (
        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.7"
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

function LayersIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9a9079"
            strokeWidth="1.6"
        >
            <path d="m12 3 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 16 9 5 9-5" />
        </svg>
    )
}

function TempleIcon() {
    return (
        <svg
            width="28"
            height="28"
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

function ColumnIcon() {
    return (
        <svg
            width="28"
            height="28"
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

function LocationLargeIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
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

function BrickIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
        >
            <path d="M3 6h26v20H3z" />
            <path d="M3 13h26M3 20h26" />
            <path d="M10 6v7M21 6v7M7 13v7M18 13v7M25 13v7M11 20v6M22 20v6" />
        </svg>
    )
}

function VisitIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <rect
                x="5"
                y="7"
                width="22"
                height="20"
                rx="1"
            />
            <path d="M10 4v6M22 4v6M5 12h22" />
            <path d="M12 19h8M12 22h5" />
        </svg>
    )
}

function CompassIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
        >
            <circle
                cx="12"
                cy="12"
                r="9"
            />
            <path d="m15 9-2 5-5 2 2-5 5-2Z" />
        </svg>
    )
}

function PlayIcon() {
    return (
        <svg
            width="24"
            height="24"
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
            width="40"
            height="34"
            viewBox="0 0 40 34"
            fill="#9a9079"
            className="mx-auto"
        >
            <path d="M4 19C4 10 9 5 17 3v5c-5 2-7 5-7 9h7v14H4V19Zm19 0c0-9 5-14 13-16v5c-5 2-7 5-7 9h7v14H23V19Z" />
        </svg>
    )
}

function ArrowIcon() {
    return (
        <svg
            width="15"
            height="15"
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
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.7"
        >
            <path d="M5 12h14M14 7l5 5-5 5" />
        </svg>
    )
}