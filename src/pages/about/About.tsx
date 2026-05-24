import ShareButton from "../others/buttons/ShareButton.tsx";

export default function About() {
    return (
        <section className="bg-white py-20 md:py-28">
            <div className="max-w-3xl mx-auto px-6">
                <p className="uppercase tracking-[0.25em] text-[11px] text-black/40 mb-5">
                    Independent Editorial Journal
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none mb-12 md:mb-16 text-black/95">
                    About
                </h1>

                <p className="text-xl sm:text-2xl md:text-3xl font-serif leading-[1.45] text-black/90 max-w-2xl mb-8">
                    Ésque is an independent photographic journal exploring the relationship
                    between landscape, architecture, and visual culture.
                </p>

                <p className="text-[15px] sm:text-[17px] leading-8 text-black/70 mb-10">
                    Photography is approached as observation rather than spectacle —
                    focusing on atmosphere, structure, and spatial experience. Through
                    travel, essays, and curated imagery, the journal documents places
                    with an emphasis on visual rhythm, material presence, and cultural memory.
                </p>

                <div className="w-14 h-px bg-black/10 my-12" />

                <h2 className="font-serif text-2xl sm:text-3xl tracking-tight mb-4 text-black/90">
                    On Observation
                </h2>

                <p className="text-[15px] sm:text-[17px] leading-8 text-black/70 mb-16 md:mb-20">
                    We manage the entire creative process, from the initial shutter
                    release to the final digital publication. Each curated edition
                    examines a specific region or city, offering a slower and more
                    lasting perspective beyond the noise of social media.
                </p>
            </div>

            {/* OPTIONAL IMAGE */}
            {/*
            <div className="my-16 md:my-20">
                <img
                    src="/images/about/landscape.jpg"
                    className="w-full h-[55vh] md:h-[68vh] object-cover"
                    alt="Landscape"
                />
            </div>
            */}

            <div className="max-w-3xl mx-auto px-6">
                <p className="uppercase tracking-[0.25em] text-[11px] text-black/40 mb-5">
                    The Ésque Trilogy
                </p>

                <h2 className="font-serif text-2xl sm:text-3xl tracking-tight mb-5 text-black/90">
                    A Visual Editorial System
                </h2>

                <p className="text-[15px] sm:text-[17px] leading-8 text-black/70 mb-14">
                    What began as a personal idea has gradually evolved into a digital
                    editorial ecosystem. The project documents places through travel,
                    photography, and writing, organized into three complementary perspectives.
                </p>

                <div className="group border-l border-black/10 pl-7 mb-12 transition-all duration-700 ease-out hover:border-black/30">
                    <h3 className="font-serif text-xl sm:text-2xl mb-3 tracking-tight text-black/90">
                        Photogénésque — The Moment
                    </h3>

                    <p className="text-[15px] sm:text-[17px] leading-8 text-black/70 max-w-2xl">
                        A visual gallery capturing the raw and spontaneous rhythm of everyday
                        life. Street photography focuses on fleeting moments, light, and the
                        quiet poetry of urban environments.
                    </p>
                </div>

                <div className="group border-l border-black/10 pl-7 mb-12 transition-all duration-700 ease-out hover:border-black/30">
                    <h3 className="font-serif text-xl sm:text-2xl mb-3 tracking-tight text-black/90">
                        Architectésque — The Structure
                    </h3>

                    <p className="text-[15px] sm:text-[17px] leading-8 text-black/70 max-w-2xl">
                        A study of the built environment exploring geometry, proportion,
                        and material composition. Architectural observations reveal the
                        structural logic and aesthetic language shaping cities.
                    </p>
                </div>

                <div className="group border-l border-black/10 pl-7 transition-all duration-700 ease-out hover:border-black/30">
                    <h3 className="font-serif text-xl sm:text-2xl mb-3 tracking-tight text-black/90">
                        Bibliothésque — The Narrative
                    </h3>

                    <p className="text-[15px] sm:text-[17px] leading-8 text-black/70 max-w-2xl">
                        The project's digital library where photography and writing merge
                        into curated editorial editions. Each publication forms a dialogue
                        between architecture, geography, spatial and cultural memory.
                    </p>
                </div>

                <div className="pt-12 mt-14 border-t border-black/5">
                    <ShareButton />
                </div>
            </div>
        </section>
    );
}