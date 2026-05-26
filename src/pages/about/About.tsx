import ShareButton from "../buttons/ShareButtonNew.tsx";
import AboutMap from "./AboutMap.tsx";

export default function About() {
    return (
        <section className="bg-white py-16 md:py-22">

            <div className="max-w-3xl mx-auto px-6">

                {/* INTRO */}

                <p className="uppercase tracking-[0.24em] text-[10px] text-black/35 mb-4">
                    Independent Editorial Journal
                </p>

                <h1 className="
                    font-serif
                    text-4xl
                    sm:text-5xl
                    md:text-6xl
                    leading-none
                    tracking-tight
                    text-black/95
                    mb-10
                ">
                    About
                </h1>

                <p className="
                    font-serif
                    text-xl
                    sm:text-2xl
                    md:text-[2rem]
                    leading-[1.45]
                    text-black/90
                    max-w-2xl
                    mb-6
                ">
                    Ésque is an independent visual journal exploring atmosphere,
                    architecture, movement and cultural memory through photography,
                    essays and curated editorial editions.
                </p>

                <p className="
                    text-[15px]
                    sm:text-[16px]
                    leading-8
                    text-black/68
                    max-w-2xl
                    mb-10
                ">
                    The project approaches photography as quiet observation rather than spectacle.
                    Each series documents spaces through rhythm, texture, light and spatial presence —
                    creating a slower visual experience beyond the pace of social media.
                </p>

                <div className="w-12 h-px bg-black/10 mb-10" />

                {/* OBSERVATION */}

                <h2 className="
                    font-serif
                    text-2xl
                    sm:text-3xl
                    tracking-tight
                    text-black/90
                    mb-4
                ">
                    On Observation
                </h2>

                <p className="
                    text-[15px]
                    sm:text-[16px]
                    leading-8
                    text-black/68
                    max-w-2xl
                    mb-10
                ">
                    Each edition is developed from image selection to final publication
                    as a complete editorial study. The journal moves between architecture,
                    travel and visual culture, documenting places through long-form imagery
                    and cinematic sequencing.
                </p>

            </div>

            {/* OPTIONAL IMAGE */}
            {/*
            <div className="my-14 md:my-18">
                <img
                    src="/images/about/landscape.jpg"
                    alt="Landscape"
                    className="w-full h-[52vh] md:h-[68vh] object-cover"
                />
            </div>
            */}

            <div className="max-w-3xl mx-auto px-6">

                {/* TRILOGY */}

                <p className="uppercase tracking-[0.24em] text-[10px] text-black/35 mb-4">
                    The Ésque Trilogy
                </p>

                <h2 className="
                    font-serif
                    text-2xl
                    sm:text-3xl
                    tracking-tight
                    text-black/90
                    mb-4
                ">
                    A Curated Editorial System
                </h2>

                <p className="
                    text-[15px]
                    sm:text-[16px]
                    leading-8
                    text-black/68
                    max-w-2xl
                    mb-10
                ">
                    The journal is structured through three interconnected perspectives —
                    photography, architecture and publication — forming a continuous visual archive.
                </p>

                {/* PHOTOGENESQUE */}

                <div className="
                    group
                    border-l
                    border-black/10
                    pl-6
                    mb-10
                    transition-all
                    duration-500
                    hover:border-black/30
                ">
                    <h3 className="
                        font-serif
                        text-xl
                        sm:text-2xl
                        tracking-tight
                        text-black/90
                        mb-3
                    ">
                        Photogénésque — The Moment
                    </h3>

                    <p className="
                        text-[15px]
                        sm:text-[16px]
                        leading-8
                        text-black/68
                        max-w-2xl
                    ">
                        A photographic archive focused on fleeting gestures,
                        urban silence, atmosphere and the poetry of everyday movement.
                    </p>
                </div>

                {/* ARCHITECTESQUE */}

                <div className="
                    group
                    border-l
                    border-black/10
                    pl-6
                    mb-10
                    transition-all
                    duration-500
                    hover:border-black/30
                ">
                    <h3 className="
                        font-serif
                        text-xl
                        sm:text-2xl
                        tracking-tight
                        text-black/90
                        mb-3
                    ">
                        Architectésque — The Structure
                    </h3>

                    <p className="
                        text-[15px]
                        sm:text-[16px]
                        leading-8
                        text-black/68
                        max-w-2xl
                    ">
                        A study of geometry, material language and spatial rhythm,
                        examining how architecture shapes perception and movement.
                    </p>
                </div>

                {/* BIBLIOTHESQUE */}

                <div className="
                    group
                    border-l
                    border-black/10
                    pl-6
                    transition-all
                    duration-500
                    hover:border-black/30
                ">
                    <h3 className="
                        font-serif
                        text-xl
                        sm:text-2xl
                        tracking-tight
                        text-black/90
                        mb-3
                    ">
                        Bibliothésque — The Narrative
                    </h3>

                    <p className="
                        text-[15px]
                        sm:text-[16px]
                        leading-8
                        text-black/68
                        max-w-2xl
                    ">
                        A digital collection of cinematic editorial editions where
                        photography, architecture and writing merge into long-form visual narratives.
                    </p>
                </div>

                {/* LOCATION */}

                <div className="pt-12 mt-12 border-t border-black/5">
{/*                    <p className="uppercase tracking-[0.24em] text-[10px] text-black/35 mb-4">
                        Geographic Presence
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl tracking-tight text-black/90 mb-4">
                        Stockholm
                    </h2>

                    <p className="text-[15px] sm:text-[16px] leading-8 text-black/68 max-w-2xl mb-8">
                        Developed from Stockholm, Sweden — shaped by northern light,
                        seasonal atmosphere and contemporary urban landscapes.
                    </p>*/}

                    <AboutMap />
                </div>

                {/* SHARE */}

                <div className="pt-8 mt-10 border-t border-black/5">
                    <ShareButton />
                </div>

            </div>

        </section>
    );
}