
import { Link } from "react-router-dom"
import ShareButton from "../buttons/ShareButtonNew.tsx"
import AboutMap from "./AboutMap.tsx"
import { trilogyLinks } from "../../ts/trilogyLinks.ts"
import { aboutContent } from "../../ts/aboutContent.ts"

export default function AboutNewNew() {
    return (
        <section className="bg-white text-[#181816]">
            <div className="mx-auto max-w-[1120px] px-5 pb-14 pt-8 sm:px-6 md:px-7">

                {/* HERO */}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end">

                    <div>
                        <div className="text-[9px] uppercase tracking-[0.28em] text-black/45">
                            {aboutContent.hero.eyebrow}
                        </div>

                        <h1 className="!mt-5 !mb-0 font-serif text-[48px] leading-[0.98] tracking-[-0.035em] sm:text-[65px] md:text-[76px]">
                            {aboutContent.hero.title}<br />
                            {aboutContent.hero.titleSecond}{" "}
                            <em>{aboutContent.hero.titleEmphasis}</em>
                        </h1>

                        <p className="hero !mt-6 !mb-0 !max-w-[530px] text-[15px] leading-[1.6] text-black/70 sm:text-[17px]">
                            {aboutContent.hero.introduction}
                        </p>
                    </div>

                    <div className="md:pb-2">
                        <p className="!m-0 !max-w-[360px] text-[13px] leading-[1.8] text-black/65">
                            {aboutContent.hero.description}
                        </p>

                        <div className="mt-7 h-px w-9 bg-black/30" />

                        <p className="!mt-3 !mb-0 text-[9px] uppercase tracking-[0.2em] text-black/45">
                            {aboutContent.hero.location}
                        </p>
                    </div>

                </div>


                {/* CONTENT SECTIONS */}

                {aboutContent.sections.map((section) => (
                    <div
                        key={section.id}
                        className={
                            section.id === "philosophy"
                                ? "mt-12 border-t border-black/15 pt-7"
                                : "mt-10 border-t border-black/15 pt-7"
                        }
                    >
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-[210px_minmax(0,1fr)]">

                            <div>
                                <div className="text-[9px] uppercase tracking-[0.25em] text-black/45">
                                    {section.label}
                                </div>

                                <h2 className="!mt-4 !mb-0 font-serif text-[32px] leading-[1.1] sm:text-[38px]">
                                    {section.title.map((line, index) => (
                                        <span key={line}>
                                            {index > 0 && <br />}
                                            {line}
                                        </span>
                                    ))}
                                </h2>
                            </div>

                            {section.id === "philosophy" ? (
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_190px] md:items-center">

                                    <div>
                                        {section.paragraphs.map((paragraph, index) => (
                                            <p
                                                key={index}
                                                className={
                                                    index === 0
                                                        ? "!m-0 text-[12px] leading-[1.8] text-black/65"
                                                        : "!mt-3 !mb-0 text-[12px] leading-[1.8] text-black/65"
                                                }
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>

                                    {section.quote && (
                                        <blockquote className="!m-0 border-l border-black/20 pl-5 font-serif text-[20px] italic leading-[1.35] text-black/80">
                                            {section.quote}
                                        </blockquote>
                                    )}
                                </div>
                            ) : (
                                <div>
                                    {section.paragraphs.map((paragraph, index) => (
                                        <p
                                            key={index}
                                            className={
                                                index === 0
                                                    ? "!m-0 !max-w-[650px] text-[12px] leading-[1.8] text-black/65"
                                                    : "!mt-3 !mb-0 !max-w-[650px] text-[12px] leading-[1.8] text-black/65"
                                            }
                                        >
                                            {paragraph}
                                        </p>
                                    ))}

                                    {/* TRILOGY CARDS */}

                                    {section.id === "trilogy" && (
                                        <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">
                                            {trilogyLinks.map((collection) => (
                                                <Link
                                                    key={collection.to}
                                                    to={collection.to}
                                                    className="
                                                        group relative flex flex-col
                                                        border-l border-black/15
                                                        pl-4 pr-2
                                                        transition-all duration-300
                                                        hover:border-black/70 hover:pl-5
                                                        focus-visible:outline
                                                        focus-visible:outline-1
                                                        focus-visible:outline-offset-4
                                                    "
                                                >
                                                    <div className="text-[9px] tracking-[0.2em] text-black/45">
                                                        {collection.label} / {collection.category}
                                                    </div>

                                                    <h3 className="!mt-4 !mb-0 font-serif text-[22px] transition-colors duration-300 group-hover:text-black/65">
                                                        {collection.title}
                                                    </h3>

                                                    <p className="!mt-3 !mb-0 text-[11px] leading-[1.75] text-black/60">
                                                        {collection.text}
                                                    </p>

                                                    <span
                                                        aria-hidden="true"
                                                        className="
                                                            mt-5 inline-block self-start
                                                            text-[19px] text-black/55
                                                            transition-transform duration-300
                                                            group-hover:translate-x-1
                                                            group-hover:-translate-y-1
                                                            group-hover:text-black
                                                        "
                                                    >
                                                        ↗
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                        </div>
                    </div>
                ))}


                {/* LOCATION — MAP UNCHANGED */}

                <div className="mt-12 border-t border-black/10 pt-8">
                    <div className="mb-5">

                        <div className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                            {aboutContent.geography.label}
                        </div>

                        <h2 className="!mt-2 !mb-0 text-[28px]">
                            {aboutContent.geography.title}
                        </h2>

                        <p className="!mt-3 !mb-0 !max-w-[650px] text-[13px] leading-[1.7] text-black/58">
                            {aboutContent.geography.description}
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-md border border-black/10">
                        <AboutMap />
                    </div>
                </div>


                {/* SHARE */}

                <div className="mt-8 border-t border-black/10 pt-7">
                    <ShareButton />
                </div>

            </div>
        </section>
    )
}
