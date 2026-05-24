import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="mt-24 md:mt-32 border-t border-black/10 ">

            <div className="max-w-6xl mx-auto px-6 py-14 md:py-16">

                <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-8">

                    {/* BRAND */}

                    <div className="md:col-span-5">

                        <p className="text-xs tracking-[0.28em] uppercase text-black/35 mb-5">
                            Ésque Journal
                        </p>

                        <h2 className="font-serif text-3xl sm:text-4xl leading-none mb-6">
                            Ésque
                        </h2>

                        <p className="max-w-sm text-sm sm:text-base leading-relaxed text-black/60">
                            Independent photographic and editorial journal exploring
                            architecture, atmosphere, travel and visual culture.
                        </p>

                    </div>


                    {/* LINKS */}

                    <div className="md:col-span-3 md:col-start-8">

                        <p className="text-xs tracking-[0.25em] uppercase text-black/35 mb-5">
                            Navigation
                        </p>

                        <nav className="flex flex-col gap-3 text-sm sm:text-base font-serif">

                            <Link
                                to="/about"
                                className="opacity-60 hover:opacity-100 transition"
                            >
                                About
                            </Link>

                            <Link
                                to="/contact"
                                className="opacity-60 hover:opacity-100 transition"
                            >
                                Contact
                            </Link>

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="opacity-60 hover:opacity-100 transition"
                            >
                                Instagram
                            </a>

                        </nav>

                    </div>

                </div>


                {/* BOTTOM */}

                <div className="mt-14 pt-6 border-t border-black/8 flex flex-col md:flex-row md:justify-between md:items-center gap-3 text-[11px] tracking-[0.12em] uppercase text-black/35">

                    <p>
                        © {new Date().getFullYear()} Ésque
                    </p>

                    <p>
                        All visual material protected by copyright
                    </p>

                </div>

            </div>

        </footer>
    );
}