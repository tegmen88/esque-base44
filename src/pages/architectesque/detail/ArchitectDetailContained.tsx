export default function ArchitectDetailContained() {
    return (
        <article className="bg-white">

            <div className="max-w-6xl mx-auto px-6 py-24">

                {/* HERO */}
                <div className="mb-24">
                    <img
                        src="/images/arch/milano-hero.jpg"
                        className="w-full h-[70vh] object-cover"
                    />
                </div>

                {/* TITLE */}
                <header className="mb-20">
                    <h1 className="text-5xl font-serif mb-4">
                        Milano Linear
                    </h1>
                    <p className="text-black/60">
                        Milan, Italy — 2025
                    </p>
                </header>

                {/* INTRO */}
                <section className="max-w-2xl mb-24 text-lg leading-relaxed">
                    <p>
                        A study in repetition and structural rhythm.
                        The facades of Milan reveal a language of vertical
                        order and restrained geometry.
                    </p>
                </section>

                {/* IMAGE + TEXT */}
                <section className="grid md:grid-cols-2 gap-16 items-center mb-24">
                    <img
                        src="/images/arch/milano-detail1.jpg"
                        className="w-full object-cover"
                    />

                    <p className="text-lg leading-relaxed">
                        Vertical rhythms define the architectural language of the district.
                        Subtle shifts in shadow and materiality reveal the deeper structure
                        behind the urban facade.
                    </p>
                </section>

                {/* IMAGE GRID */}
                <section className="grid md:grid-cols-2 gap-12 mb-24">
                    <img src="/images/arch/milano-detail2.jpg" />
                    <img src="/images/arch/milano-detail3.jpg" />
                    <img src="/images/arch/milano-detail4.jpg" />
                    <img src="/images/arch/milano-detail5.jpg" />
                </section>

                {/* META */}
                <footer className="text-sm text-black/60">
                    <p>Location: Milan, Italy</p>
                    <p>Study: Urban Linear Structures</p>
                    <p>Series: Architectésque</p>
                </footer>

            </div>
        </article>
    );
}