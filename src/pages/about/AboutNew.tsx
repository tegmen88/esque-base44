import ShareButton from "../buttons/ShareButtonNew.tsx"
import AboutMap from "./AboutMap.tsx"

export default function About() {
    return (
        <section className="bg-white text-[#181816]">

            <div className="mx-auto max-w-[1120px] px-5 pb-14 pt-8 sm:px-6 md:px-7">

                {/* HERO */}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_280px] md:items-end">

                    <div>

                        <h1 className="text-[48px] sm:text-[58px] md:text-[66px]">
                            About
                        </h1>

                        <p className="hero !mt-4 !max-w-[690px] text-[18px] sm:text-[21px] leading-[1.5] text-black/82">
                            Ésque is an independent visual journal exploring atmosphere,
                            architecture, movement and cultural memory through photography,
                            essays and curated editorial editions.
                        </p>

                    </div>


                    <div className="border-l border-black/10 pl-5">

                        <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                            Editorial Focus
                        </div>

                        <p className="!mt-3 !mb-0 !max-w-none text-[11px] leading-[1.65] text-black/55">
                            Photography, architecture and long-form visual storytelling
                            through a connected digital archive.
                        </p>

                    </div>

                </div>


                {/* INTRO */}

                <div className="mt-8 max-w-[760px]">

                    <p className="!m-0 !max-w-none text-[13px] leading-[1.75] text-black/60">
                        The project approaches photography as quiet observation rather
                        than spectacle. Each series documents spaces through rhythm,
                        texture, light and spatial presence — creating a slower visual
                        experience beyond the pace of social media.
                    </p>

                </div>


                {/* DIVIDER */}

                <div className="mt-12 border-t border-black/10" />


                {/* OBSERVATION */}

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-[210px_minmax(0,1fr)]">

                    <div>

                        <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                            Editorial Method
                        </div>

                        <h2 className="!mt-2 !mb-0 text-[28px]">
                            On Observation
                        </h2>

                    </div>


                    <p className="!m-0 !max-w-[700px] text-[13px] leading-[1.75] text-black/60">
                        Each edition is developed from image selection to final publication
                        as a complete editorial study. The journal moves between architecture,
                        travel and visual culture, documenting places through long-form imagery
                        and cinematic sequencing.
                    </p>

                </div>


                {/* TRILOGY */}

                <div className="mt-14">

                    <div className="mb-5">

                        <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                            The Ésque Trilogy
                        </div>

                        <h2 className="!mt-2 !mb-0 text-[30px]">
                            A Curated Editorial System
                        </h2>

                        <p className="!mt-3 !mb-0 !max-w-[680px] text-[13px] leading-[1.7] text-black/58">
                            The journal is structured through three interconnected perspectives —
                            photography, architecture and publication — forming a continuous
                            visual archive.
                        </p>

                    </div>


                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">

                        {/* PHOTOGENESQUE */}

                        <div className="flex min-h-[235px] flex-col rounded-md border border-black/10 bg-white p-[17px]">

                            <div className="flex items-center justify-between">

                                <span className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                                    Photography
                                </span>

                                <span className="text-[10px] text-black/30">
                                    01
                                </span>

                            </div>

                            <h3 className="!mt-8 !mb-0 text-[24px]">
                                Photogénésque
                            </h3>

                            <div className="cards text-[11px] text-black/45">
                                The Moment
                            </div>

                            <p className="!mt-4 !mb-0 !max-w-none text-[12px] leading-[1.7] text-black/55">
                                A photographic archive focused on fleeting gestures,
                                urban silence, atmosphere and the poetry of everyday movement.
                            </p>

                        </div>


                        {/* ARCHITECTESQUE */}

                        <div className="flex min-h-[235px] flex-col rounded-md border border-black/10 bg-white p-[17px]">

                            <div className="flex items-center justify-between">

                                <span className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                                    Architecture
                                </span>

                                <span className="text-[10px] text-black/30">
                                    02
                                </span>

                            </div>

                            <h3 className="!mt-8 !mb-0 text-[24px]">
                                Architectésque
                            </h3>

                            <div className="cards text-[11px] text-black/45">
                                The Structure
                            </div>

                            <p className="!mt-4 !mb-0 !max-w-none text-[12px] leading-[1.7] text-black/55">
                                A study of geometry, material language and spatial rhythm,
                                examining how architecture shapes perception and movement.
                            </p>

                        </div>


                        {/* BIBLIOTHESQUE */}

                        <div className="flex min-h-[235px] flex-col rounded-md border border-black/10 bg-white p-[17px]">

                            <div className="flex items-center justify-between">

                                <span className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                                    Publication
                                </span>

                                <span className="text-[10px] text-black/30">
                                    03
                                </span>

                            </div>

                            <h3 className="!mt-8 !mb-0 text-[24px]">
                                Bibliothésque
                            </h3>

                            <div className="cards text-[11px] text-black/45">
                                The Narrative
                            </div>

                            <p className="!mt-4 !mb-0 !max-w-none text-[12px] leading-[1.7] text-black/55">
                                A digital collection of cinematic editorial editions where
                                photography, architecture and writing merge into long-form
                                visual narratives.
                            </p>

                        </div>

                    </div>

                </div>


                {/* LOCATION */}

                <div className="mt-12 border-t border-black/10 pt-8">

                    <div className="mb-5">

                        <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                            Geographic Presence
                        </div>

                        <h2 className="!mt-2 !mb-0 text-[28px]">
                            Stockholm
                        </h2>

                        <p className="!mt-3 !mb-0 !max-w-[650px] text-[13px] leading-[1.7] text-black/58">
                            Developed from Stockholm, Sweden — shaped by northern light,
                            seasonal atmosphere and contemporary urban landscapes.
                        </p>

                    </div>


                    <div className="overflow-hidden rounded-md border border-black/10">
                        <AboutMap />
                    </div>

                </div>


                {/* SHARE */}

                <div className="mt-8 border-t border-black/10 pt-7">
                    <ShareButton />
                </div>

            </div>

        </section>
    )
}