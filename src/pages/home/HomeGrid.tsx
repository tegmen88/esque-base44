
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { homeTiles } from "../../ts/homeContent";

type HomepageImages = {
    hero: string | null;
    photogenesque: string | null;
    architectesque: string | null;
    bibliothesque: string | null;
    totalImages?: number;
};

const API_URL = import.meta.env.VITE_HOME_API_URL;

export default function Home() {
    const [images, setImages] =
        useState<HomepageImages | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadImages() {
            try {
                if (!API_URL) {
                    throw new Error(
                        "VITE_HOME_API_URL is missing"
                    );
                }

                const response = await fetch(API_URL, {
                    signal: controller.signal,
                    cache: "no-store",
                });

                if (!response.ok) {
                    throw new Error(
                        `API error: ${response.status}`
                    );
                }

                const data: HomepageImages =
                    await response.json();

                if (!controller.signal.aborted) {
                    setImages(data);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Home:", error);
                }
            }
        }

        loadImages();

        return () => controller.abort();
    }, []);

    const imageByRoute: Record<string, string | null> = {
        "/photogenesque": images?.photogenesque ?? null,
        "/architectesque": images?.architectesque ?? null,
        "/bibliothesque": images?.bibliothesque ?? null,
    };

    const gridAreas = [
        "md:col-span-8 md:row-span-2",
        "md:col-span-4 md:row-span-1",
        "md:col-span-4 md:row-span-1",
    ];

    return (
        <main className="w-full bg-[var(--site-bg)]">
            <section
                aria-label="Explore Ésque Trilogy"
                className="
                    grid w-full grid-cols-1
                    gap-[3px] bg-[var(--site-bg)]
                    md:grid-cols-12
                    md:auto-rows-[260px]
                    lg:auto-rows-[310px]
                    xl:auto-rows-[360px]
                "
            >
                {homeTiles.map((tile, index) => {
                    const image = imageByRoute[tile.to];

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
                                ${gridAreas[index] ?? "md:col-span-4"}
                            `}
                        >
                            {/* IMAGE */}
                            {image && (
                                <img
                                    src={image}
                                    alt=""
                                    loading={
                                        index === 0 ? "eager" : "lazy"
                                    }
                                    className="
                                        absolute inset-0
                                        h-full w-full
                                        object-cover object-center
                                        transition-transform
                                        duration-1000 ease-out
                                        group-hover:scale-[1.045]
                                    "
                                />
                            )}

                            {/* IMAGE OVERLAY */}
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

                            {/* TEXT CONTENT */}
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
                                {/* CATEGORY */}
                                <span
                                    className="
                                        text-[10px]
                                        font-medium uppercase
                                        tracking-[0.24em]
                                        !text-[#E8D5AD]
                                    "
                                >
                                    {tile.label}
                                </span>

                                {/* TITLE */}
                                <h2
                                    className="
                                        mt-3 font-serif
                                        text-[30px]
                                        font-normal
                                        leading-[1.1]
                                        tracking-[-0.025em]
                                        text-white
                                        md:text-[34px]
                                        xl:text-[42px]
                                    "
                                >
                                    {tile.title}
                                </h2>

                                {/* DESCRIPTION */}
                                {tile.description && (
                                    <p
                                        className="
                                            mt-3 max-w-[290px]
                                            text-[14px]
                                            leading-relaxed
                                            !text-[#E8D5AD]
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
