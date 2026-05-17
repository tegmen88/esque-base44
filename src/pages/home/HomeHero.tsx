import { Link } from "react-router-dom"
import { editions } from "../../ts/bibliothequeEditions"
import { trilogyLinks } from "../../ts/trilogyLinks"
import ButtonNew from "../others/buttons/ButtonNew"

function shuffleArray<T>(array: T[]) {
    return [...array].sort(() => Math.random() - 0.5)
}

export default function HomeHero() {

    const shuffled = shuffleArray(editions)

    const main = shuffled[0]
    const second = shuffled[1]
    const third = shuffled[2]

    return (
        <main className="min-h-screen text-black overflow-hidden">

            <section className="min-h-screen px-5 sm:px-8 md:px-12 lg:px-14 py-14 sm:py-20 lg:py-24 flex items-center">

                <div className="max-w-7xl mx-auto w-full">

                    {/* TOP META */}

                    <div className="mb-12 sm:mb-16 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between sm:items-center text-[9px] sm:text-[10px] tracking-[0.38em] sm:tracking-[0.55em] uppercase text-black/35">

                        <p>Independent Cinematic Travel Journal</p>

                        <p>Volume I</p>

                    </div>

                    {/* HERO */}

                    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-14 sm:gap-16 lg:gap-20 items-center">

                        {/* LEFT */}

                        <div className="relative z-20">

                            <p className="text-[9px] sm:text-[10px] tracking-[0.42em] sm:tracking-[0.6em] uppercase text-black/35 mb-6 sm:mb-8">
                                The Editorial Trilogy
                            </p>

                            <h1 className="font-serif text-[4.2rem] sm:text-7xl md:text-8xl lg:text-[8.8rem] leading-[0.88] tracking-tight mb-8 sm:mb-10">
                                The
                                <br />
                                Ésque
                                <br />
                                Trilogy
                            </h1>

                            <p className="max-w-md text-base md:text-lg leading-relaxed text-black/55 mb-10 sm:mb-12">
                                A cinematic archive of places, journeys and visual
                                essays — written and photographed as digital magazines
                                from the world’s most atmospheric destinations.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">

                                <Link
                                    to={`/bibliothesque/${main.slug}`}
                                    className="w-full sm:w-auto"
                                >
                                    <ButtonNew
                                        variant="primary"
                                        className="w-full sm:w-auto"
                                    >
                                        Read edition
                                    </ButtonNew>
                                </Link>

                                <a
                                    href="#trilogy"
                                    className="w-full sm:w-auto"
                                >
                                    <ButtonNew
                                        variant="secondary"
                                        className="w-full sm:w-auto"
                                    >
                                        Explore trilogy
                                    </ButtonNew>
                                </a>

                            </div>

                        </div>

                        {/* RIGHT */}

                        <div className="relative h-[440px] sm:h-[560px] md:h-[650px] lg:h-[720px] mt-4 lg:mt-0">

                            {/* BACKGROUND NUMBER */}

                            <div className="absolute -top-8 sm:-top-10 lg:-top-12 left-2 sm:left-8 text-[8rem] sm:text-[12rem] lg:text-[16rem] font-serif text-black/[0.03] leading-none select-none">
                                03
                            </div>

                            {/* MAIN IMAGE */}

                            <Link
                                to={`/bibliothesque/${main.slug}`}
                                className="
                                    group
                                    absolute
                                    top-0
                                    right-0

                                    w-[70%]
                                    sm:w-[64%]

                                    h-[72%]
                                    sm:h-[80%]

                                    overflow-hidden
                                    rounded-[2px]

                                    shadow-[0_35px_100px_rgba(0,0,0,0.16)]

                                    transition-all
                                    duration-700
                                    ease-out

                                    hover:-translate-y-1
                                "
                            >

                                <img
                                    src={main.cover}
                                    alt={main.title}
                                    className="
                                        w-full
                                        h-full
                                        object-cover

                                        transition-transform
                                        duration-1400
                                        ease-out

                                        group-hover:scale-[1.03]
                                    "
                                />

                            </Link>

                            {/* SECOND IMAGE */}

                            <Link
                                to={`/bibliothesque/${second.slug}`}
                                className="
                                    group
                                    absolute

                                    bottom-[3%]
                                    left-[2%]

                                    sm:left-[4%]

                                    w-[42%]
                                    sm:w-[39%]

                                    h-[44%]

                                    overflow-hidden
                                    rounded-xs

                                    shadow-[0_25px_70px_rgba(0,0,0,0.14)]

                                    transition-all
                                    duration-700
                                    ease-out

                                    hover:-translate-y-1
                                "
                            >

                                <img
                                    src={second.cover}
                                    alt={second.title}
                                    className="
                                        w-full
                                        h-full
                                        object-cover

                                        transition-transform
                                        duration-1400
                                        ease-out

                                        group-hover:scale-[1.04]
                                    "
                                />

                            </Link>

                            {/* THIRD IMAGE */}

                            <Link
                                to={`/bibliothesque/${third.slug}`}
                                className="
                                    group
                                    absolute

                                    bottom-[18%]
                                    left-[35%]

                                    w-[36%]
                                    sm:w-[34%]

                                    h-[38%]

                                    overflow-hidden
                                    rounded-[2px]

                                    shadow-[0_22px_60px_rgba(0,0,0,0.12)]

                                    transition-all
                                    duration-700
                                    ease-out

                                    hover:-translate-y-1
                                "
                            >

                                <img
                                    src={third.cover}
                                    alt={third.title}
                                    className="
                                        w-full
                                        h-full
                                        object-cover

                                        transition-transform
                                        duration-[1400ms]
                                        ease-out

                                        group-hover:scale-[1.04]
                                    "
                                />

                            </Link>

                            {/* THIN FRAME */}

                            <div className="absolute top-[20%] left-[10%] sm:top-[18%] sm:left-[14%] w-[50%] h-[48%] sm:h-[52%] border border-black/8" />

                            {/* CAPTION CARD */}

                            <Link
                                to={`/bibliothesque/${main.slug}`}
                                className="
                                    group
                                    absolute

                                    top-[10%]
                                    left-0

                                    z-30

                                    w-[250px]
                                    sm:w-[310px]

                                    bg-[#f7f4ee]/92
                                    backdrop-blur

                                    px-5
                                    sm:px-7

                                    py-5
                                    sm:py-6

                                    border border-black/10

                                    shadow-[0_25px_70px_rgba(0,0,0,0.08)]

                                    transition-all
                                    duration-700
                                    ease-out

                                    hover:-translate-y-1


                                "
                            >

                                <p className="text-[9px] sm:text-[10px] tracking-[0.35em] sm:tracking-[0.45em] uppercase text-black/35 mb-4">
                                    Featured Edition
                                </p>

                                <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-3 transition-all duration-700 ease-out group-hover:translate-x-1">
                                    {main.title}
                                </h2>

                                <p className="text-xs sm:text-sm leading-relaxed text-black/55 mb-4">
                                    {main.description}
                                </p>

                                <p className="text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.35em] uppercase text-black/35">
                                    {main.region} / {main.year}
                                </p>

                            </Link>

                        </div>

                    </div>

                    {/* TRILOGY LINKS */}

                    <div
                        id="trilogy"
                        className="mt-14 sm:mt-20 border-t border-black/10 grid md:grid-cols-3"
                    >

                        {trilogyLinks.map((item) => (

                            <Link
                                key={item.title}
                                to={item.to}
                                className="
                                    group

                                    py-10
                                    md:px-8

                                    border-b
                                    md:border-b-0

                                    border-black/10

                                    transition-all
                                    duration-700
                                    ease-out

                                    hover:bg-white/20
                                "
                            >

                                <p className="
                                    text-[9px]
                                    sm:text-[10px]

                                    tracking-[0.45em]
                                    uppercase

                                    text-black/35

                                    mb-5

                                    transition-all
                                    duration-500

                                    group-hover:tracking-[0.55em]
                                ">
                                    {item.label}
                                </p>

                                <h3 className="
                                    font-serif
                                    text-3xl
                                    sm:text-4xl
                                    md:text-3xl

                                    mb-4

                                    transition-all
                                    duration-700
                                    ease-out

                                    group-hover:translate-x-1
                                ">
                                    {item.title}
                                </h3>

                                <p className="
                                    text-sm
                                    leading-[1.9]
                                    text-black/58
                                    max-w-sm
                                ">
                                    {item.text}
                                </p>

                                <p className="
                                    mt-7

                                    text-[9px]
                                    sm:text-[10px]

                                    tracking-[0.35em]
                                    uppercase

                                    text-black/35

                                    transition-all
                                    duration-500

                                    group-hover:text-black
                                    group-hover:tracking-[0.45em]
                                ">
                                    Enter Section
                                </p>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>

        </main>
    )
}