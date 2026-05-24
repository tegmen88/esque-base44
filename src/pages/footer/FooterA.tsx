import { Link } from "react-router-dom"
import SearchA from "../others/ai/search/Search.tsx";

export default function Footer() {

    return (

        <footer className="mt-24 md:mt-32 border-t border-black/10 py-10 md:py-12">

            <div className="flex justify-between items-start">

                {/* LEFT LINKS */}

                <div className="flex gap-6 text-sm font-serif">

                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>

                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Instagram
                    </a>

                </div>

                {/* RIGHT SEARCH */}

                <SearchA />

            </div>

        </footer>

    )

}