export default function About() {

    return (

        <section className="py-32 bg-white">

            <div className="max-w-3xl mx-auto px-6">

                {/* TITLE */}

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-16">
                    About
                </h1>


                {/* LEAD PARAGRAPH */}

                <p className="text-xl md:text-2xl font-serif leading-relaxed mb-12">
                    Ésque is an independent photographic journal exploring the
                    relationship between landscape, architecture, and visual culture.
                </p>


                {/* BODY */}

                <div className="space-y-8 text-lg leading-relaxed text-black/80">

                    <p>
                        The project documents places through travel,
                        photography and editorial writing. Each edition
                        examines a specific region, city or cultural landscape.
                    </p>

                    <p>
                        Photography is approached as observation rather than
                        spectacle — focusing on atmosphere, structure and
                        spatial experience.
                    </p>

                    <p>
                        Essays and visual sequences form a dialogue between
                        architecture, geography and cultural memory.
                    </p>

                </div>

            </div>

        </section>

    )

}