export default function HomeG() {
    return (
        <section className="min-h-screen bg-white flex items-center relative overflow-hidden">

            {/* Container */}
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center px-10 py-20">

                {/* LEFT - TEXT */}
                <div className="relative z-10">

                    <div className="mb-8 text-[10px] tracking-[0.6em] uppercase text-black/40">
                        Issue I
                    </div>

                    <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] tracking-tight mb-10">
                        The Ésque
                        <br />
                        Trilogy
                    </h1>

                    <p className="text-lg text-black/60 max-w-sm leading-relaxed mb-12">
                        A vision to document the world through moment,
                        structure, and narrative.
                    </p>

                    {/* subtle line */}
                    <div className="flex items-center gap-4 text-black/40 text-sm">
                        <div className="w-10 h-[1px] bg-black/30" />
                        Editorial Series
                    </div>
                </div>

                {/* RIGHT - IMAGE COMPOSITION */}
                <div className="relative h-[600px]">

                    {/* Main image */}
                    <img
                        src="/images/arch/pexels-photo-911738.jpeg"
                        alt=""
                        className="absolute right-0 top-0 w-[75%] h-[85%] object-cover shadow-xl"
                    />

                    {/* Small accent image */}
                    <img
                        src="/images/arch/pexels-photo-7078717.jpeg"
                        alt=""
                        className="absolute bottom-0 left-[10%] w-[45%] h-[45%] object-cover shadow-lg"
                    />

                    {/* subtle frame box (design detail) */}
                    <div className="absolute -top-6 -left-6 w-[60%] h-[60%] border border-black/10" />

                </div>

            </div>
        </section>
    );
}