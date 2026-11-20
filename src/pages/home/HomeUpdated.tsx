
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    homeTiles,
    type HomeTile,
} from "../../ts/homeContent";

import "./Home.css";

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

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
            } catch (err) {
                if (!controller.signal.aborted) {
                    console.error("Home:", err);
                    setError("Unable to load photography.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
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

    const tiles: HomeTile[] = homeTiles.map((tile) => ({
        ...tile,
        image: imageByRoute[tile.to] ?? undefined,
    }));

    return (
        <main
            className="esque-home"
            aria-busy={loading}
        >
            <section
                aria-label="Explore Ésque Trilogy"
                className="
                    esque-home__grid
                    grid w-full grid-cols-1
                    md:grid-cols-12
                    md:auto-rows-[260px]
                    lg:auto-rows-[310px]
                    xl:auto-rows-[360px]
                "
            >
                {tiles.map((tile, index) => {
                    const area =
                        index === 0
                            ? "md:col-span-8 md:row-span-2"
                            : "md:col-span-4 md:row-span-1";

                    return (
                        <Link
                            key={tile.to}
                            to={tile.to}
                            className={`
                                esque-home__tile
                                group relative block
                                h-[360px] overflow-hidden
                                sm:h-[440px]
                                md:h-auto
                                ${area}
                            `}
                        >
                            {tile.image && (
                                <img
                                    src={tile.image}
                                    alt=""
                                    loading={
                                        index === 0
                                            ? "eager"
                                            : "lazy"
                                    }
                                    fetchPriority={
                                        index === 0
                                            ? "high"
                                            : "auto"
                                    }
                                    className="
                                        esque-home__image
                                        absolute inset-0
                                        h-full w-full
                                        object-cover
                                        object-center
                                    "
                                />
                            )}

                            <div className="esque-home__overlay" />

                            <div className="esque-home__content">
                                <div className="esque-home__details">
                                    <span className="esque-home__category">
                                        {tile.label}
                                    </span>

                                    <span className="esque-home__line" />

                                    <h2 className="esque-home__title">
                                        {tile.title}
                                    </h2>

                                    <p className="esque-home__description">
                                        {tile.description}
                                    </p>
                                </div>

                                <span
                                    className="esque-home__arrow"
                                    aria-hidden="true"
                                >
                                    →
                                </span>
                            </div>
                        </Link>
                    );
                })}
            </section>

            {error && (
                <p
                    className="esque-home__error"
                    role="alert"
                >
                    {error}
                </p>
            )}
        </main>
    );
}
