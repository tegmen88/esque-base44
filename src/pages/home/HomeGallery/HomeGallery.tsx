
import { useEffect, useState } from "react";

import {
    homeHero,
    homeTiles,
    type HomeHero,
    type HomeTile,
} from "../../../ts/homeContent";

import GalleryHero from "./GalleryHero";
import GalleryCollections from "./GalleryCollections";

import "./HomeGallery.css";

type HomepageImages = {
    hero: string | null;
    photogenesque: string | null;
    architectesque: string | null;
    bibliothesque: string | null;
    totalImages?: number;
};

const API_URL = import.meta.env.VITE_HOME_API_URL;

export default function HomeGallery() {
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
                    console.error("HomeGallery:", err);
                    setError("Unable to load images.");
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

    const hero: HomeHero = {
        ...homeHero,
        image: images?.hero ?? undefined,
    };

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
            className="esque-gallery"
            aria-busy={loading}
        >
            <GalleryHero hero={hero} />

            <GalleryCollections tiles={tiles} />

            {error && (
                <p
                    className="gallery-error"
                    role="alert"
                >
                    {error}
                </p>
            )}
        </main>
    );
}
