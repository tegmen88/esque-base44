import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="py-8">
            <div className="flex items-center justify-between">
                <Link to="/" className="text-2xl tracking-[0.06em]">
                    Ésque
                </Link>

{/*                <Link
                    to="/"
                    className="text-2xl tracking-[0.06em] transition-opacity hover:opacity-70"
                >
                    Ésque
                </Link>*/}

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-8 text-lg">
                    <Link to="/photogenesque">Photogénésque</Link>
                    <Link to="/architectesque">Architectésque</Link>
                    <Link to="/bibliothesque">Bibliothésque</Link>
                </div>

                {/* Mobile button */}

                {/* Option 1 */}
{/*                <button
                    className="md:hidden flex flex-col justify-center gap-1.5"
                    onClick={() => setOpen(!open)}
                >
                    <span className="block h-[1px] w-6 bg-black"></span>
                    <span className="block h-[1px] w-6 bg-black"></span>
                    <span className="block h-[1px] w-6 bg-black"></span>
                </button>*/}

                {/* Option 2 */}
{/*                <button
                    className="md:hidden flex flex-col justify-center gap-1.5"
                    onClick={() => setOpen(!open)}
                >
                    <span className="block h-[1px] w-6 bg-black"></span>
                    <span className="block h-[1px] w-6 bg-black"></span>
                    <span className="block h-[1px] w-6 bg-black"></span>
                </button>*/}

                {/* Option 3 */}
                <button
                    className="md:hidden flex flex-col justify-center gap-2"
                    onClick={() => setOpen(!open)}
                >
                    <span className="block h-[1px] w-6 bg-black"></span>
                    <span className="block h-[1px] w-4 bg-black self-end"></span>
                </button>

                {/* Option 4 */}
{/*                <button
                    className="md:hidden text-lg tracking-wide"
                    onClick={() => setOpen(!open)}
                >
                    Menu
                </button>*/}

            </div>

            {/* Mobile menu */}
{/*            {open && (
                <div className="mt-6 flex flex-col gap-6 text-lg md:hidden">
                    <a href="/architectesque">Architectésque</a>
                    <a href="/photogenesque">Photogénésque</a>
                    <a href="/bibliothesque">Bibliothésque</a>
                </div>*/}

            {/* Fullscreen overlay */}
            {open && (
                // <div className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-12 text-2xl z-50">
            <div className="fixed inset-0 bg-[#DBDED5] flex flex-col items-center justify-center gap-12 text-2xl z-50">
                <button
                        className="absolute top-8 right-6 text-xl"
                        onClick={() => setOpen(false)}
                    >
                        ×
                    </button>

                    <a href="/architectesque" onClick={() => setOpen(false)}>
                        Architectésque
                    </a>
                    <a href="/photogenesque" onClick={() => setOpen(false)}>
                        Photogénésque
                    </a>
                    <a href="/bibliothesque" onClick={() => setOpen(false)}>
                        Bibliothésque
                    </a>
                </div>

            )}
        </nav>
    );
}