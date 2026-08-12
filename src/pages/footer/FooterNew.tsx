import { Link } from "react-router-dom";
import SubscribeForm from "./SubscribeForm";

export default function Footer() {
    return (
        <footer className="mt-24 md:mt-32 border-t border-black/10">

            <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-6 py-14 sm:py-16 md:py-18">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-12">

                    {/* BRAND */}

                    <div className="lg:col-span-5">

                        <p className="mb-5 text-xs tracking-[0.28em] uppercase text-black/35">
                            Ésque Journal
                        </p>

                        <h2 className="mb-6 font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-none">
                            Ésque
                        </h2>

                        <p className="max-w-sm text-sm sm:text-base leading-relaxed text-black/60">
                            Independent photographic and editorial journal exploring
                            architecture, atmosphere, travel and visual culture.
                        </p>

                    </div>


                    {/* RIGHT COLUMN */}

                    <div className="lg:col-span-5 lg:col-start-8">

                        {/* SUBSCRIBE */}

                        <div className="max-w-xl">

                            <p className="mb-5 text-xs tracking-[0.25em] uppercase text-black/35">
                                Editorial Letter
                            </p>

                            <p className="mb-6 max-w-md text-sm sm:text-base leading-relaxed text-black/55">
                                Selected writings and visual essays. Sent occasionally.
                            </p>

                            <SubscribeForm />

                        </div>


                        {/* NAVIGATION */}

                        <div className="mt-10 sm:mt-12">

                            <p className="mb-6 text-xs tracking-[0.25em] uppercase text-black/35">
                                Navigation
                            </p>

                            <nav className="flex flex-wrap gap-x-10 sm:gap-x-12 gap-y-3 text-sm sm:text-base font-serif">

                                <Link
                                    to="/about"
                                    className="text-black/60 hover:text-black transition-colors duration-500"
                                >
                                    About
                                </Link>

                                <Link
                                    to="/contact"
                                    className="text-black/60 hover:text-black transition-colors duration-500"
                                >
                                    Contact
                                </Link>

                                <a
                                    href="https://www.instagram.com/esque.trilogy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black/60 hover:text-black transition-colors duration-500"
                                >
                                    Instagram
                                </a>

                                <a
                                    href="https://youtube.com/playlist?list=PLNcZNn9VSAHg&si=bUsNL2Mdkz3zoaEL"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-black/60 hover:text-black transition-colors duration-500"
                                >
                                    YouTube
                                </a>

                            </nav>

                        </div>

                    </div>

                </div>


                {/* BOTTOM */}

                <div className="
                    mt-14 sm:mt-16
                    pt-6
                    border-t border-black/8

                    flex flex-col
                    sm:flex-row
                    sm:justify-between
                    sm:items-center

                    gap-3 sm:gap-6

                    text-[10px] sm:text-[11px]
                    tracking-[0.12em]
                    uppercase
                    text-black/35
                ">

                    <p>
                        © {new Date().getFullYear()} Ésque
                    </p>

                    <p className="sm:text-right">
                        All visual material protected by copyright
                    </p>

                </div>

            </div>

        </footer>
    );
}