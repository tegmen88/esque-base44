export default function HomeF() {
    return (
        <section className="relative min-h-screen bg-white flex items-center overflow-hidden">

            {/* Background collage */}
            <div className="absolute inset-0 grid grid-cols-3 opacity-20">
                <img src="/photo.jpg" className="object-cover w-full h-full" />
                <img src="/architecture.jpg" className="object-cover w-full h-full" />
                <img src="/book.jpg" className="object-cover w-full h-full" />
            </div>

            {/* Content */}
            <div className="relative max-w-4xl mx-auto text-center px-6">
                <div className="mb-6 text-xs tracking-[0.4em] uppercase text-black/60">
                    Issue I
                </div>

                <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8">
                    The Ésque Trilogy
                </h1>

                <p className="text-lg text-black/70">
                    A study in moment, structure, and narrative.
                </p>
            </div>

        </section>
    );
}