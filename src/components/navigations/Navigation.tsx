import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import ChatWidget from "../../pages/aichat/ChatWidget.tsx";

export default function Navigation() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <nav className="py-8">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="logo text-2xl tracking-[0.06em]">
                        Ésque
                    </Link>

                    {/* Desktop nav */}
                    <div className="nav hidden md:flex items-center gap-8 text-lg">

                        <NavLink
                            to="/photogenesque"
                            className={({ isActive }) =>
                                `relative pb-1 transition-opacity duration-300 hover:opacity-60
                                 after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:bg-black
                                 after:transition-all after:duration-500 after:ease-out
                                 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`
                            }
                        >
                            Photogénésque
                        </NavLink>

                        <NavLink
                            to="/architectesque"
                            className={({ isActive }) =>
                                `relative pb-1 transition-opacity duration-300 hover:opacity-60
                                 after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:bg-black
                                 after:transition-all after:duration-500 after:ease-out
                                 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`
                            }
                        >
                            Architectésque
                        </NavLink>

                        <NavLink
                            to="/bibliothesque"
                            className={({ isActive }) =>
                                `relative pb-1 transition-opacity duration-300 hover:opacity-60
                                 after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:bg-black
                                 after:transition-all after:duration-500 after:ease-out
                                 ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`
                            }
                        >
                            Bibliothésque
                        </NavLink>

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

                {/* Fullscreen overlay */}
                {open && (
                    <div className="fixed inset-0 bg-[#DBDED5] flex flex-col items-center justify-center gap-12 text-2xl z-60">

                        <button
                            type="button"
                            className="absolute top-8 right-6 text-xl hover:opacity-60 transition cursor-pointer"
                            onClick={() => setOpen(false)}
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

                    </div>
                )}
            </nav>

            {!open && <ChatWidget />}
        </>
    );
}