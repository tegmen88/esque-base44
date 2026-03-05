import { Link } from "react-router-dom"

export default function Footer() {

    return (

        <footer className="mt-32 border-t border-black/10 py-12">

            <div className="max-w-6xl mx-auto px-6">

                {/* LINKS */}

                <div className="flex flex-wrap gap-6 text-sm font-serif mb-8">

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

                <div className="flex justify-between items-center text-xs text-black/40">

                    <p>
                        © {new Date().getFullYear()} Ésque
                    </p>

                    <p className="hidden md:block">
                        Independent photographic journal
                    </p>

                </div>

            </div>

        </footer>

    )
}