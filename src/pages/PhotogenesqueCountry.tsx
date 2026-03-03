import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { photos } from "../ts/photos";
import type { Country } from "../ts/photos";

export default function PhotogenesqueCountry() {
    const { country } = useParams<{ country: Country }>();

    if (!country || !(country in photos)) {
        return (
            <div className="py-24 text-center">
                Not found
            </div>
        );
    }

    const countryPhotos = photos[country];
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    // 🔒 Lock scroll when lightbox open
    useEffect(() => {
        if (activeIndex !== null) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [activeIndex]);

    // ⌨️ Keyboard navigation
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (activeIndex === null) return;

            if (e.key === "Escape") {
                setActiveIndex(null);
            }

            if (e.key === "ArrowRight") {
                setActiveIndex(
                    (prev) =>
                        prev !== null
                            ? (prev + 1) % countryPhotos.length
                            : null
                );
            }

            if (e.key === "ArrowLeft") {
                setActiveIndex(
                    (prev) =>
                        prev !== null
                            ? (prev - 1 + countryPhotos.length) %
                            countryPhotos.length
                            : null
                );
            }
        };

        window.addEventListener("keydown", handleKey);
        return () =>
            window.removeEventListener("keydown", handleKey);
    }, [activeIndex, countryPhotos.length]);

    return (
        <div className="py-24">
            <div className="mx-auto max-w-6xl px-6">
                <h1 className="text-4xl mb-16 capitalize">
                    {country}
                </h1>

                {/* Masonry */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-12">
                    {countryPhotos.map((src, index) => (
                        <div
                            key={index}
                            className="mb-12 break-inside-avoid cursor-pointer"
                            onClick={() => setActiveIndex(index)}
                        >
                            <img
                                src={src}
                                alt=""
                                className="w-full h-auto transition-opacity hover:opacity-90"
                                loading="lazy"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {activeIndex !== null && (
                <div
                    className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 transition-opacity duration-300"
                    onClick={() => setActiveIndex(null)}
                >
                    {/* Close */}
                    <button
                        className="absolute top-8 right-10 text-white text-2xl font-light opacity-80 hover:opacity-100 transition"
                        onClick={() => setActiveIndex(null)}
                    >
                        ×
                    </button>

                    {/* Counter */}
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-sm tracking-widest opacity-70">
                        {activeIndex + 1} / {countryPhotos.length}
                    </div>

                    {/* Left arrow */}
                    <button
                        className="absolute left-12 top-1/2 -translate-y-1/2 text-white text-4xl font-light opacity-70 hover:opacity-100 transition"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(
                                (activeIndex - 1 + countryPhotos.length) %
                                countryPhotos.length
                            );
                        }}
                    >
                        ‹
                    </button>

                    {/* Right arrow */}
                    <button
                        className="absolute right-12 top-1/2 -translate-y-1/2 text-white text-4xl font-light opacity-70 hover:opacity-100 transition"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(
                                (activeIndex + 1) %
                                countryPhotos.length
                            );
                        }}
                    >
                        ›
                    </button>

                    {/* Image */}
                    <img
                        key={activeIndex}
                        src={countryPhotos[activeIndex]}
                        alt=""
                        className="max-h-[85vh] max-w-[85vw] object-contain animate-fadeIn"
                        // className="max-h-[85vh] max-w-[85vw] object-contain animate-slideFade"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
}