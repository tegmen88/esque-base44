import {
    ArrowIcon,
    ArrowWhiteIcon,
    PlayIcon,
    QuoteIcon
} from "./ArchitectureIcons"


type Props = {
    data: any
    imageText: any
    fullImage: any
    twoImages: any
    video: any
    quote: any
    magazine: any
}


export default function ArchitectureCards({
                                              data,
                                              imageText,
                                              fullImage,
                                              twoImages,
                                              video,
                                              quote,
                                              magazine
                                          }: Props) {
    return (
        <div className="mt-12 grid grid-cols-1 gap-2.5 md:grid-cols-3">

            {imageText && (
                <ArticleCard
                    title={imageText.title}
                    image={imageText.image}
                    text={imageText.text}
                    href={imageText.href}
                />
            )}


            {fullImage && (
                <ArticleCard
                    title={fullImage.title}
                    image={fullImage.image}
                    text={fullImage.caption}
                    href={fullImage.href}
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
                            .map(
                                (
                                    src: string,
                                    index: number
                                ) => (
                                    <img
                                        key={index}
                                        src={src}
                                        alt={`${data.title} ${index + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                )
                            )}
                    </div>

                    <p className={cardTextClass}>
                        {twoImages.caption}
                    </p>

                    <ReadMore href={twoImages.href} />

                </div>
            )}


            {/* VIDEO */}

            {video && (
                <div className={cardClass}>

                    <h2 className={cardTitleClass}>
                        Experience {prettyCity(data.city)}
                    </h2>

                    <div className="relative h-[126px] overflow-hidden rounded-md bg-black">

                        {video.url ? (
                            <video
                                src={video.url}
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <img
                                src={data.hero}
                                alt={data.title}
                                className="h-full w-full object-cover"
                            />
                        )}

                        {video.url && (
                            <a
                                href={video.url}
                                target="_blank"
                                rel="noreferrer"
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-black/25">
                                    <PlayIcon />
                                </span>
                            </a>
                        )}

                    </div>

                    <p className={cardTextClass}>
                        {video.caption}
                    </p>

                    {video.url && (
                        <a
                            href={video.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-[10px] font-semibold"
                        >
                            Watch the full video
                            <ArrowIcon />
                        </a>
                    )}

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
                                src={
                                    data.magazineCover ||
                                    data.hero
                                }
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
    )
}


/* ============================================================= */
/* ARTICLE CARD */
/* ============================================================= */

function ArticleCard({
                         title,
                         image,
                         text,
                         href
                     }: {
    title: string
    image: string
    text: string
    href?: string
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

            <ReadMore href={href} />

        </div>
    )
}


/* ============================================================= */
/* READ MORE */
/* ============================================================= */

function ReadMore({
                      href
                  }: {
    href?: string
}) {
    if (!href) {
        return (
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold">
                Read more
                <ArrowIcon />
            </span>
        )
    }

    return (
        <a
            href={href}
            className="inline-flex items-center gap-2 text-[10px] font-semibold"
        >
            Read more
            <ArrowIcon />
        </a>
    )
}


/* ============================================================= */
/* STYLE */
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