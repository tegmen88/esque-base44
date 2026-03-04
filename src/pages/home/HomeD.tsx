export default function HomeD() {
    return (
        <section className="min-h-screen bg-white flex items-center">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-8 items-center">

                {/* Text */}
                <div>
                    <div className="mb-6 text-xs tracking-[0.4em] uppercase text-black/60">
                        Issue I
                    </div>

                    <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8">
                        The Ésque Trilogy
                    </h1>

                    <p className="text-lg text-black/70 mb-10 max-w-md">
                        A study in moment, structure, and narrative.
                    </p>

                    <button className="border border-black px-8 py-3 text-sm tracking-wide hover:bg-black hover:text-white transition">
                        Explore the Editions
                    </button>
                </div>

                {/* Image stack */}
                <div className="grid grid-cols-3 gap-4 h-[600px]">
                    <img src="/photo.jpg" className="object-cover w-full h-full" />
                    <img src="/architecture.jpg" className="object-cover w-full h-full" />
                    <img src="/book.jpg" className="object-cover w-full h-full" />
                </div>

            </div>
        </section>
    );
}