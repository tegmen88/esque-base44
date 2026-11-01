
import { useCallback, useState } from "react"
import { NavLink, Link } from "react-router-dom"
import { Search } from "lucide-react"

import ChatWidget from "../../pages/aichat/ChatWidget.tsx"
import SearchOverlay from "./navbarUI/SearchOverlay.tsx";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative pb-1 transition-opacity duration-300 hover:opacity-60
     after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:bg-black
     after:transition-all after:duration-500 after:ease-out
     ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`

export default function Navigation() {
    const [open, setOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)

    const openSearch = () => {
        setOpen(false)
        setSearchOpen(true)
    }

    const closeSearch = useCallback(() => {
        setSearchOpen(false)
    }, [])

    return (
        <>
            <nav className="relative z-40 py-8">
                <div className="flex items-center justify-between">

                    {/* LOGO */}

                    <Link
                        to="/"
                        className="logo text-[26px] font-normal tracking-[0.12em]"
                    >
                        Ésque
                    </Link>

                    {/* DESKTOP NAVIGATION */}

                    <div className="nav hidden items-center gap-8 text-lg md:flex">
                        <NavLink
                            to="/photogenesque"
                            className={navLinkClass}
                        >
                            Photogénésque
                        </NavLink>

                        <NavLink
                            to="/architectesque"
                            className={navLinkClass}
                        >
                            Architectésque
                        </NavLink>

                        <NavLink
                            to="/bibliothesque"
                            className={navLinkClass}
                        >
                            Bibliothésque
                        </NavLink>
                    </div>

                    {/* ACTIONS */}

                    <div className="flex items-center gap-5 md:gap-7">

                        {/* SEARCH */}

                        <button
                            type="button"
                            onClick={openSearch}
                            aria-label="Open search"
                            title="Search Ésque Trilogy"
                            className="cursor-pointer transition-opacity duration-300 hover:opacity-50"
                        >
                            <Search
                                size={21}
                                strokeWidth={1.5}
                            />
                        </button>

                        {/* MOBILE MENU */}

                        <button
                            type="button"
                            className="flex flex-col justify-center gap-2 md:hidden"
                            onClick={() => setOpen(!open)}
                            aria-label={open ? "Close navigation" : "Open navigation"}
                        >
                            <span className="block h-[1px] w-6 bg-black" />
                            <span className="block h-[1px] w-4 self-end bg-black" />
                        </button>
                    </div>
                </div>

                {/* MOBILE NAVIGATION */}

                {open && (
                    <div className="fixed inset-0 z-60 flex flex-col items-center justify-center gap-12 bg-[#F6F4F0] text-2xl">

                        <button
                            type="button"
                            className="absolute right-6 top-8 cursor-pointer text-xl transition hover:opacity-60"
                            onClick={() => setOpen(false)}
                            aria-label="Close navigation"
                        >
                            ×
                        </button>

                        <NavLink
                            to="/photogenesque"
                            onClick={() => setOpen(false)}
                            className="transition hover:opacity-60"
                        >
                            Photogénésque
                        </NavLink>

                        <NavLink
                            to="/architectesque"
                            onClick={() => setOpen(false)}
                            className="transition hover:opacity-60"
                        >
                            Architectésque
                        </NavLink>

                        <NavLink
                            to="/bibliothesque"
                            onClick={() => setOpen(false)}
                            className="transition hover:opacity-60"
                        >
                            Bibliothésque
                        </NavLink>

                        <button
                            type="button"
                            onClick={openSearch}
                            className="flex cursor-pointer items-center gap-3 transition hover:opacity-60"
                        >
                            <Search size={22} strokeWidth={1.5} />
                            Search
                        </button>
                    </div>
                )}
            </nav>

            <SearchOverlay
                open={searchOpen}
                onClose={closeSearch}
            />

            {!open && !searchOpen && <ChatWidget />}
        </>
    )
}
