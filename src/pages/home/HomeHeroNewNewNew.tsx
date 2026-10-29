
import { useState } from "react";
import { Link } from "react-router-dom";

import { homeTiles } from "../../ts/homeTiles";
import { getRandomHomeImages } from "../../ts/homeImages";

export default function HomeHeroNewNew() {
    const [images] = useState<string[]>(getRandomHomeImages);

    return (
        <main className="w-full bg-white">
            <section
                aria-label="Explore Ésque Trilogy"
                className="
                    grid w-full grid-cols-1
                    gap-[3px] bg-white
                    md:grid-cols-12
                    md:auto-rows-[260px]
                    lg:auto-rows-[310px]
                    xl:auto-rows-[360px]
                "
            >
                {homeTiles.map((tile, index) => {
                    const image =
                        images.length > 0
                            ? images[index % images.length]
                            : undefined;

                    return (
                        <Link
                            key={tile.title}
                            to={tile.to}
                            className={`
                                group relative block
                                h-[340px] overflow-hidden
                                bg-[#77736e]
                                sm:h-[420px]
                                md:h-auto
                                ${tile.area}
                            `}
                        >
                            {image && (
                                <img
                                    src={image}
                                    alt=""
                                    loading={index === 0 ? "eager" : "lazy"}
                                    className={`
                                        absolute inset-0
                                        h-full w-full
                                        object-cover
                                        ${tile.position || "object-center"}
                                        transition-transform
                                        duration-1000 ease-out
                                        group-hover:scale-[1.045]
                                    `}
                                />
                            )}

                            {/* Bildöverlägg */}
                            <div
                                className="
                                    absolute inset-0
                                    bg-gradient-to-t
                                    from-black/70
                                    via-black/25
                                    to-black/10
                                    transition-opacity
                                    duration-500
                                    group-hover:opacity-90
                                "
                            />

                            {/* Textinnehåll */}
                            <div
                                className="
                                    absolute inset-0
                                    flex flex-col
                                    justify-end
                                    p-7 text-white
                                    md:p-8
                                    xl:p-10
                                "
                            >
                                <span
                                    className="
                                        text-[9px]
                                        font-medium uppercase
                                        tracking-[0.24em]
                                        text-white/85
                                    "
                                >
                                    {tile.label}
                                </span>

                                <h2
                                    className="
                                        mt-3 font-serif
                                        text-[30px]
                                        font-normal
                                        leading-[1.1]
                                        tracking-[-0.025em]
                                        md:text-[34px]
                                        xl:text-[42px]
                                    "
                                >
                                    {tile.title}
                                </h2>

                                {tile.description && (
                                    <p
                                        className="
                                            mt-3 max-w-[290px]
                                            text-[12px]
                                            leading-relaxed
                                            text-white/85
                                            md:text-[13px]
                                        "
                                    >
                                        {tile.description}
                                    </p>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </section>
        </main>
    );
}
