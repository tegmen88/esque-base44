import { Link } from "react-router-dom"

export default function Footer() {

    return (

        <footer className="mt-24 md:mt-32 border-t border-black/10 py-10 md:py-12">

            <div className="max-w-6xl mx-auto px-6">


                {/* LINKS */}

                <div className="footer flex flex-wrap gap-5 md:gap-6 text-sm md:text-base font-serif mb-8">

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

                </div>


                {/* COPYRIGHT */}

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 text-xs md:text-sm text-black/40">

                    <p className="copywright">
                        © {new Date().getFullYear()} Ésque
                    </p>

                    <p className="copywright hidden md:block">
                        Independent photographic journal
                    </p>

                </div>

            </div>

        </footer>

    )

}