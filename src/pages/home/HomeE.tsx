export default function HomeE() {
    return (
        <section className="min-h-screen bg-white flex items-center relative overflow-hidden">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-16 px-8">

                {/* Text */}
                <div>
                    <div className="issue mb-6 text-xs tracking-[0.4em] uppercase text-black/60">
                        Issue I
                    </div>

                    <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8">
                        The Ésque Trilogy
                    </h1>

                    <p className="hero text-lg text-black/70 mb-10">
                        A vision to document the world through moment,
                        structure, and narrative.
                    </p>
                </div>

                {/* Overlapping images */}
                <div className="relative h-[650px]">

                    <img
                        src="../../../public/images/arch/pexels-photo-911738.jpeg"
                        className="absolute top-0 right-0 w-[70%] h-[70%] object-cover shadow-xl"
                    />

                    <img
                        src="../../../public/images/arch/pexels-photo-7078717.jpeg"
                        className="absolute bottom-0 left-0 w-[60%] h-[60%] object-cover shadow-xl"
                    />

                    <img
                        src="../../../public/images/arch/pexels-photo-6940084.jpeg"
                        className="absolute top-1/3 left-1/4 w-[50%] h-[50%] object-cover shadow-xl"
                    />

                </div>

            </div>
        </section>
    );
}