import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="py-8">
            <div className="flex items-center justify-between">
                <div className="text-2xl tracking-[0.06em]">
                    Ésque
                </div>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-8 text-lg">
                    <a href="/architectesque">Architectésque</a>
                    <a href="/photogenesque">Photogénésque</a>
                    <a href="/bibliothesque">Bibliothésque</a>
                </div>

                {/* Mobile button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="mt-6 flex flex-col gap-6 text-lg md:hidden">
                    <a href="/architectesque">Architectésque</a>
                    <a href="/photogenesque">Photogénésque</a>
                    <a href="/bibliothesque">Bibliothésque</a>
                </div>
            )}
        </nav>
    );
}