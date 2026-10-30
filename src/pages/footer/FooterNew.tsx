
import { Link } from "react-router-dom"
import SubscribeForm from "./SubscribeForm"
import { footerContent } from "../../ts/footerContent.ts"

export default function Footer() {
    return (
        <footer className="mt-24 md:mt-32 border-t border-black/10">

            <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-6 py-14 sm:py-16 md:py-18">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-12">

                    {/* BRAND */}

                    <div className="lg:col-span-5">

                        <p className="mb-5 text-xs tracking-[0.28em] uppercase text-black/35">
                            {footerContent.brand.label}
                        </p>

                        <h2 className="mb-6 font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-none">
                            {footerContent.brand.title}
                        </h2>

                        <p className="max-w-sm text-sm sm:text-base leading-relaxed text-black/60">
                            {footerContent.brand.description}
                        </p>

                    </div>


                    {/* RIGHT COLUMN */}

                    <div className="lg:col-span-5 lg:col-start-8">

                        {/* SUBSCRIBE */}

                        <div className="max-w-xl">

                            <p className="mb-5 text-xs tracking-[0.25em] uppercase text-black/35">
                                {footerContent.newsletter.label}
                            </p>

                            <p className="mb-6 max-w-md text-sm sm:text-base leading-relaxed text-black/55">
                                {footerContent.newsletter.description}
                            </p>

                            <SubscribeForm />

                        </div>


                        {/* NAVIGATION */}

                        <div className="mt-10 sm:mt-12">

                            <p className="mb-6 text-xs tracking-[0.25em] uppercase text-black/35">
                                {footerContent.navigation.label}
                            </p>

                            <nav className="flex flex-wrap gap-x-10 sm:gap-x-12 gap-y-3 text-sm sm:text-base font-serif">

                                {footerContent.navigation.links.map((item) => (

                                    item.external ? (

                                        <a
                                            key={item.to}
                                            href={item.to}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-black/60 hover:text-black transition-colors duration-500"
                                        >
                                            {item.label}
                                        </a>

                                    ) : (

                                        <Link
                                            key={item.to}
                                            to={item.to}
                                            className="text-black/60 hover:text-black transition-colors duration-500"
                                        >
                                            {item.label}
                                        </Link>

                                    )

                                ))}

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
                        © {new Date().getFullYear()} {footerContent.bottom.copyrightName}
                    </p>

                    <p className="sm:text-right">
                        {footerContent.bottom.copyrightNotice}
                    </p>

                </div>

            </div>

        </footer>
    )
}
