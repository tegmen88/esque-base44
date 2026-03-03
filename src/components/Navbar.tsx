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