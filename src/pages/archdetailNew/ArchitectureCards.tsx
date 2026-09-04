import {
    ArrowIcon,
    ArrowWhiteIcon,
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
        <div className="mt-12">

            {/* ============================================================= */}
            {/* TOP ROW                                                       */}
            {/* ============================================================= */}

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">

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

                        {/*<ReadMore href={twoImages.href} />*/}

                    </div>
                )}

            </div>


            {/* ============================================================= */}
            {/* BOTTOM ROW                                                    */}
            {/* ============================================================= */}

            <div className="mt-2.5 grid grid-cols-1 gap-2.5 md:grid-cols-[1.12fr_0.92fr_1.04fr]">


                {/* ========================================================= */}
                {/* VIDEO                                                     */}
                {/* ========================================================= */}

                {video && (
                    <div className="flex h-[280px] min-w-0 flex-col overflow-hidden rounded-md border border-black/10 bg-white p-[13px]">

                        <h2 className="!m-0 text-[11.5px] font-semibold leading-tight">
                            Experience {prettyCity(data.city)}
                        </h2>


                        <div className="mt-[12px] h-[126px] overflow-hidden rounded-md bg-black">

                            {video.url ? (
                                <video
                                    src={video.url}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="auto"
                                    controls={false}
                                    disablePictureInPicture
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <img
                                    src={data.hero}
                                    alt={data.title}
                                    className="h-full w-full object-cover"
                                />
                            )}

                        </div>


                        <p className="!mt-[10px] !mb-0 !max-w-none text-[9.5px] leading-[1.5] text-[#45413c]">
                            {video.caption}
                        </p>


                        <div className="mt-auto">

                            {video.url ? (
                                <a
                                    href={video.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex w-fit items-center gap-2 text-[10px] font-semibold"
                                >
                                    Watch the full video
                                    <ArrowIcon />
                                </a>
                            ) : (
                                <span className="inline-flex w-fit items-center gap-2 text-[10px] font-semibold">
                                    Watch the full video
                                    <ArrowIcon />
                                </span>
                            )}

                        </div>

                    </div>
                )}


                {/* ========================================================= */}
                {/* QUOTE                                                     */}
                {/* ========================================================= */}

                {quote && (
                    <div className="flex h-[280px] min-w-0 items-center justify-center overflow-hidden rounded-md border border-black/10 bg-[#f5f3ee] px-[27px]">

                        <div className="w-full max-w-[210px]">

                            <div className="mb-[8px] flex justify-start pl-[4px]">
                                <QuoteIcon />
                            </div>


                            <div className="text-center font-serif text-[14px] leading-[1.42] text-[#181816]">
                                {quote.text}
                            </div>

                        </div>

                    </div>
                )}


                {/* MAGAZINE */}

                {magazine && (
                    <div className="flex h-[280px] min-w-0 flex-col overflow-hidden rounded-md border border-black/10 bg-white p-[13px]">

                        <h2 className="!m-0 text-[11.5px] font-semibold leading-tight">
                            Architecture Magazine
                        </h2>

                        <div className="mt-[18px] grid grid-cols-[105px_minmax(0,1fr)] gap-[15px]">

                            {/* COVER */}

                            <div className="h-[145px] overflow-hidden rounded-[3px] bg-[#f3f3f1]">

                                {data.magazineCover && (
                                    <img
                                        src={data.magazineCover}
                                        alt={`${data.title} magazine`}
                                        className="h-full w-full object-cover"
                                    />
                                )}

                            </div>


                            {/* TEXT + BUTTON */}

                            <div className="flex h-[145px] min-w-0 flex-col">

                                <p className="!m-0 !max-w-none text-[9px] leading-[1.55] text-[#45413c]">
                                    A deeper look at the architecture,
                                    history and urban structure of{" "}
                                    {data.title}.
                                </p>

                                <a
                                    href={magazine.archUrl || undefined}
                                    target={magazine.archUrl ? "_blank" : undefined}
                                    rel={magazine.archUrl ? "noreferrer" : undefined}
                                    className="mt-[42px] inline-flex h-[29px] w-fit items-center gap-[5px] whitespace-nowrap rounded-[3px] bg-[#171715] px-[9px] text-[8px] font-medium text-white"
                                >
                                    Read the magazine
                                    <ArrowWhiteIcon />
                                </a>

                            </div>

                        </div>

                    </div>
                )}

            </div>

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
                         // href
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

            {/*<ReadMore href={href} />*/}

        </div>
    )
}


/* ============================================================= */
/* READ MORE                                                      */
/* ============================================================= */

/*function ReadMore({
                      href
                  }: {
    href?: string
}) {
    if (!href) {
        return (
            <span className="inline-flex w-fit items-center gap-2 text-[10px] font-semibold">
                Read more
                <ArrowIcon />
            </span>
        )
    }

    return (
        <a
            href={href}
            className="inline-flex w-fit items-center gap-2 text-[10px] font-semibold"
        >
            Read more
            <ArrowIcon />
        </a>
    )
}*/


/* ============================================================= */
/* TOP CARD STYLE                                                 */
/* ============================================================= */

const cardClass =
    "grid h-[280px] min-w-0 grid-rows-[auto_126px_minmax(0,1fr)_auto] gap-y-3 overflow-hidden rounded-md border border-black/10 bg-white p-[13px]"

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