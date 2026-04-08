import ShareButton from "./ShareButton.tsx";

export default function About() {

    return (

        <section className="bg-white py-24 md:py-32">

            {/* TEXT BLOCK */}

            <div className="max-w-3xl mx-auto px-6">

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-12 md:mb-16">
                    About
                </h1>


                {/* VISION */}

                <p className="text-lg sm:text-xl md:text-2xl font-serif leading-relaxed text-black/90 mb-8">
                    Ésque is an independent photographic journal exploring the relationship
                    between landscape, architecture, and visual culture.
                </p>

                <p className="text-base sm:text-lg leading-relaxed text-black/80 mb-8">
                    Photography is approached as observation rather than spectacle —
                    focusing on atmosphere, structure, and spatial experience. Through
                    travel, essays, and curated imagery, the journal documents places
                    with an emphasis on visual rhythm, material presence, and cultural memory.
                </p>

                <div className="border-t border-black/10 my-10"></div>


                {/* PHILOSOPHY */}

                <h2 className="font-serif text-xl sm:text-2xl mb-3">
                    Our Philosophy
                </h2>

                <p className="text-base sm:text-lg leading-relaxed text-black/80 mb-12">
                    We manage the entire creative process, from the initial shutter
                    release to the final digital publication. Each curated edition
                    examines a specific region or city, offering a slower and more
                    lasting perspective beyond the noise of social media.
                </p>

            </div>


            {/* FULL WIDTH IMAGE (optional) */}

            {/*
      <div className="my-24">
        <img
          src="/images/about/landscape.jpg"
          className="w-full h-[60vh] md:h-[70vh] object-cover"
          alt="Landscape"
        />
      </div>
      */}


            {/* STRUCTURE */}

            <div className="max-w-3xl mx-auto px-6">

                <h2 className="font-serif text-xl sm:text-2xl mb-3">
                    The Structure
                </h2>

                <p className="text-base sm:text-lg leading-relaxed text-black/80 mb-10">
                    What began as a personal idea has gradually evolved into a digital
                    editorial ecosystem. The project documents places through travel,
                    photography, and writing, organized into three complementary perspectives.
                </p>


                {/* CHAPTER */}

                <div className="border-l-2 border-black pl-6 mb-12">

                    <h3 className="font-serif text-lg sm:text-xl mb-2">
                        Photogénésque — The Moment
                    </h3>

                    <p className="text-base sm:text-lg leading-relaxed text-black/80">
                        A visual gallery capturing the raw and spontaneous rhythm of everyday
                        life. Street photography focuses on fleeting moments, light, and the
                        quiet poetry of urban environments.
                    </p>

                </div>


                <div className="border-l-2 border-black pl-6 mb-12">

                    <h3 className="font-serif text-lg sm:text-xl mb-2">
                        Architectésque — The Structure
                    </h3>

                    <p className="text-base sm:text-lg leading-relaxed text-black/80">
                        A study of the built environment exploring geometry, proportion,
                        and material composition. Architectural observations reveal the
                        structural logic and aesthetic language shaping cities.
                    </p>

                </div>


                <div className="border-l-2 border-black pl-6">

                    <h3 className="font-serif text-lg sm:text-xl mb-2">
                        Bibliothésque — The Narrative
                    </h3>

                    <p className="text-base sm:text-lg leading-relaxed text-black/80">
                        The project's digital library where photography and writing merge
                        into curated editorial editions. Each publication forms a dialogue
                        between architecture, geography, spatial and cultural memory.
                    </p>

                </div>

                {/* SHARE */}
                <ShareButton />

            </div>

        </section>

    )

}