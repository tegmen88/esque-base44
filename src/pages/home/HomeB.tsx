export default function HomeHeroA() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">

            {/* Subtil bakgrundstypografi */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-[12vw] font-serif text-black/5 leading-none text-center select-none">
                    PHOTOGÉNÉSQUE<br />
                    ARCHITECTÉSQUE<br />
                    BIBLIOTHÉSQUE
                </div>
            </div>

            {/* Content */}
            <div className="relative text-center max-w-3xl px-6">
                <h1 className="text-5xl md:text-6xl font-serif mb-6">
                    The Ésque Trilogy
                </h1>
                <p className="text-lg text-black/70">
                    A study in moment, structure, and narrative.
                </p>
            </div>

        </section>
    );
}