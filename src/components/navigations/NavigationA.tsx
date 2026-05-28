import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import SearchOverlay from "../../pages/others/ai/search/SearchOverlay.tsx";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function NavigationA() {

    const [open, setOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const navigate = useNavigate();

/*    useEffect(() => {

        function handleKey(e: KeyboardEvent){

            if(e.key === "/"){

                e.preventDefault()
                setSearchOpen(true)

            }

        }

        window.addEventListener("keydown", handleKey)

        return () => window.removeEventListener("keydown", handleKey)

    }, [])*/

    return (
        <nav className="py-8">

            <div className="flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="text-2xl tracking-[0.06em]"
                >
                    Ésque
                </Link>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-8 text-lg">

                    <NavLink to="/photogenesque">
                        Photogénésque
                    </NavLink>

                    <NavLink to="/architectesque">
                        Architectésque
                    </NavLink>

                    <NavLink to="/bibliothesque">
                        Bibliothésque
                    </NavLink>

                    {/* Search icon */}
                    <button
                        onClick={() => {
                            setOpen(false)
                            setSearchOpen(true)
                        }}
                        aria-label="Search"
                        className="hover:opacity-60"
                    >
                        <MagnifyingGlassIcon className="w-5 h-5" />
                    </button>

                </div>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden flex flex-col justify-center gap-2"
                    onClick={() => setOpen(!open)}
                >
                    <span className="block h-[1px] w-6 bg-black"></span>
                    <span className="block h-[1px] w-4 bg-black self-end"></span>
                </button>

            </div>

            {/* Mobile menu */}
            {open && (
                <div className="fixed inset-0 bg-[#DBDED5] flex flex-col items-center justify-center gap-12 text-2xl z-50">

                    <button
                        className="absolute top-8 right-6 text-xl"
                        onClick={() => setOpen(false)}
                    >
                        ×
                    </button>

                    <NavLink
                        to="/photogenesque"
                        onClick={() => setOpen(false)}
                    >
                        Photogénésque
                    </NavLink>

                    <NavLink
                        to="/architectesque"
                        onClick={() => setOpen(false)}
                    >
                        Architectésque
                    </NavLink>

                    <NavLink
                        to="/bibliothesque"
                        onClick={() => setOpen(false)}
                    >
                        Bibliothésque
                    </NavLink>

                    <button
                        onClick={() => {
                            setOpen(false)
                            setSearchOpen(true)
                        }}
                    >
                        <MagnifyingGlassIcon className="w-6 h-6" />
                    </button>

                </div>
            )}

            {/* Search overlay (måste ligga här) */}
            <SearchOverlay
                open={searchOpen}
                onClose={() => setSearchOpen(false)}
                onSearch={(query) => navigate(`/search?q=${query}`)}
            />

        </nav>
    );
}