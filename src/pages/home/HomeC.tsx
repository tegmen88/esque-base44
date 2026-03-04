export default function HomeC() {
    return (
        <section className="relative min-h-screen bg-white flex items-center justify-center">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-16 px-8">

                {/* Text */}
                <div>
                    <div className="mb-6 text-sm tracking-[0.3em] uppercase text-black/60">
                        Issue I
                    </div>

                    <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8">
                        The Ésque Trilogy
                    </h1>

                    <p className="text-lg text-black/70 mb-8">
                        A vision to document the world through moment,
                        structure, and narrative.
                    </p>

                    <button className="border border-black px-8 py-3 text-sm tracking-wide hover:bg-black hover:text-white transition">
                        Explore the Editions
                    </button>
                </div>

                {/* Image */}
                <div className="relative">
                    <img
                        src="/hero-image.jpg"
                        alt=""
                        className="w-full h-[600px] object-cover"
                    />
                </div>

            </div>

        </section>
    );
}