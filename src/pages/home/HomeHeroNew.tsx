import { useMemo } from "react"
import { Link } from "react-router-dom"

import { editions } from "../../ts/bibliothequeEditions"
import { trilogyLinks } from "../../ts/trilogyLinks"
import ButtonNew from "../buttons/ButtonNew"


function shuffleArray<T>(array: T[]) {
    return [...array].sort(() => Math.random() - 0.5)
}


export default function HomeHero() {

    const shuffled = useMemo(
        () => shuffleArray(editions),
        []
    )

    const main = shuffled[0]
    const second = shuffled[1]
    const third = shuffled[2]


    if (!main || !second || !third) {
        return null
    }


    return (
        <main className="min-h-screen bg-white text-[#181816]">

            <div className="mx-auto max-w-[1120px] px-5 pb-14 pt-5 sm:px-6 md:px-7">


                {/* ========================================================= */}
                {/* TOP META                                                  */}
                {/* ========================================================= */}

                <div className="nav mb-7 flex flex-wrap items-center justify-between gap-3 text-[10px] text-black/45">

                    <span>
                        Independent Cinematic Travel Journal
                    </span>

                    <span>
                        Volume I · The Ésque Trilogy
                    </span>

                </div>


                {/* ========================================================= */}
                {/* TITLE                                                     */}
                {/* ========================================================= */}

                <div className="max-w-[760px]">

                    <div className="issue text-[9px] uppercase text-black/40">
                        The Editorial Trilogy
                    </div>

                    <h1 className="text-[48px] sm:text-[58px] md:text-[66px]">
                        The Ésque Trilogy
                    </h1>

                    <p className="hero !mt-4 !max-w-[600px] text-[14px] text-black/60">
                        A cinematic archive of places, journeys and visual essays —
                        written and photographed as digital magazines from some of
                        the world&apos;s most atmospheric destinations.
                    </p>

                </div>


                {/* ========================================================= */}
                {/* META                                                      */}
                {/* ========================================================= */}

                <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] text-black/50">

                    <span>
                        Travel
                    </span>

                    <span className="text-black/25">
                        •
                    </span>

                    <span>
                        Photography
                    </span>

                    <span className="text-black/25">
                        •
                    </span>

                    <span>
                        Architecture
                    </span>

                    <span className="text-black/25">
                        •
                    </span>

                    <span>
                        Digital Editions
                    </span>

                </div>


                {/* ========================================================= */}
                {/* HERO GRID                                                 */}
                {/* ========================================================= */}

                <div className="mt-6 grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,2.72fr)_minmax(190px,.96fr)]">


                    {/* MAIN IMAGE */}

                    <Link
                        to={`/bibliothesque/${main.slug}`}
                        className="group relative h-[430px] overflow-hidden rounded-md sm:h-[470px]"
                    >

                        <img
                            src={main.cover}
                            alt={main.title}
                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                        />


                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-5 pb-5 pt-20">

                            <div className="text-[9px] uppercase tracking-[0.25em] text-white/70">
                                Featured Edition
                            </div>

                            <div className="mt-2 font-serif text-[27px] leading-tight text-white">
                                {main.title}
                            </div>

                            <div className="mt-2 text-[10px] text-white/70">
                                {main.region} · {main.year}
                            </div>

                        </div>

                    </Link>


                    {/* SIDE IMAGES */}

                    <div className="grid h-[430px] grid-rows-[211px_211px] gap-2 sm:h-[470px] sm:grid-rows-[231px_231px]">


                        {/* SECOND */}

                        <Link
                            to={`/bibliothesque/${second.slug}`}
                            className="group relative overflow-hidden rounded-md"
                        >

                            <img
                                src={second.cover}
                                alt={second.title}
                                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                            />

                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-4 pt-12">

                                <div className="font-serif text-[17px] leading-tight text-white">
                                    {second.title}
                                </div>

                                <div className="mt-1 text-[9px] text-white/70">
                                    {second.region}
                                </div>

                            </div>

                        </Link>


                        {/* THIRD */}

                        <Link
                            to={`/bibliothesque/${third.slug}`}
                            className="group relative overflow-hidden rounded-md"
                        >

                            <img
                                src={third.cover}
                                alt={third.title}
                                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                            />

                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-4 pt-12">

                                <div className="font-serif text-[17px] leading-tight text-white">
                                    {third.title}
                                </div>

                                <div className="mt-1 text-[9px] text-white/70">
                                    {third.region}
                                </div>

                            </div>

                        </Link>

                    </div>

                </div>


                {/* ========================================================= */}
                {/* INTRO + BUTTONS                                           */}
                {/* ========================================================= */}

                <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">

                    <p className="!m-0 !max-w-[680px] text-[13px] leading-[1.7] text-black/60">
                        Each edition combines photography, place, architecture and
                        atmosphere into a visual record of a journey. Together,
                        Photogenesque, Architectesque and Bibliothesque form one
                        connected editorial archive.
                    </p>


                    <div className="flex flex-wrap gap-3">

                        <Link to={`/bibliothesque/${main.slug}`}>
                            <ButtonNew variant="primary">
                                Read edition
                            </ButtonNew>
                        </Link>

                        <a href="#trilogy">
                            <ButtonNew variant="secondary">
                                Explore trilogy
                            </ButtonNew>
                        </a>

                    </div>

                </div>


                {/* ========================================================= */}
                {/* DIVIDER                                                   */}
                {/* ========================================================= */}

                <div className="mt-12 border-t border-black/10" />


                {/* ========================================================= */}
                {/* TRILOGY                                                   */}
                {/* ========================================================= */}

                <div
                    id="trilogy"
                    className="mt-7"
                >

                    <div className="mb-5 flex items-end justify-between gap-5">

                        <div>

                            <div className="text-[9px] uppercase tracking-[0.3em] text-black/40">
                                Explore
                            </div>

                            <h2 className="!mt-2 !mb-0 text-[28px]">
                                The three collections
                            </h2>

                        </div>

                        <div className="hidden text-[10px] text-black/40 sm:block">
                            Three perspectives · One archive
                        </div>

                    </div>


                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">

                        {trilogyLinks.map((item, index) => (

                            <Link
                                key={item.title}
                                to={item.to}
                                className="group flex min-h-[245px] flex-col rounded-md border border-black/10 bg-white p-[17px] transition-colors hover:bg-[#f7f5f1]"
                            >

                                <div className="flex items-center justify-between">

                                    <span className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                                        {item.label}
                                    </span>

                                    <span className="text-[10px] text-black/30">
                                        0{index + 1}
                                    </span>

                                </div>


                                <h3 className="!mt-8 !mb-0 text-[25px]">
                                    {item.title}
                                </h3>


                                <p className="!mt-4 !mb-0 !max-w-none text-[12px] leading-[1.7] text-black/55">
                                    {item.text}
                                </p>


                                <div className="mt-auto pt-7 text-[10px] font-semibold text-black/75">
                                    Enter section
                                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </div>

                            </Link>

                        ))}

                    </div>

                </div>


            </div>

        </main>
    )
}