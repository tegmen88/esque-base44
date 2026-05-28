import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { photosold1 } from "../ts/old/photosold1.ts";
import type { Country } from "../ts/old/photosold1.ts";

export default function PhotogenesqueCountryOld() {
    const { country } = useParams<{ country: Country }>();

    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    if (!country || !(country in photosold1)) {
        return (
            <section className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="text-center">
                    <p className="text-xs tracking-[0.3em] text-black/40 mb-4">
                        PHOTOGÉNÉSQUE
                    </p>

                    <h1 className="text-4xl font-serif">
                        Not found
                    </h1>
                </div>
            </section>
        );
    }

    //const countryPhotos = photos[country];
    const countryData = photosold1[country];
    const countryPhotos = countryData.images;

    useEffect(() => {
        document.body.style.overflow = activeIndex !== null ? "hidden" : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [activeIndex]);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (activeIndex === null) return;

            if (e.key === "Escape") {
                setActiveIndex(null);
            }

            if (e.key === "ArrowRight") {
                setActiveIndex((prev) =>
                    prev !== null ? (prev + 1) % countryPhotos.length : null
                );
            }

            if (e.key === "ArrowLeft") {
                setActiveIndex((prev) =>
                    prev !== null
                        ? (prev - 1 + countryPhotos.length) % countryPhotos.length
                        : null
                );
            }
        };

        window.addEventListener("keydown", handleKey);

        return () => window.removeEventListener("keydown", handleKey);
    }, [activeIndex, countryPhotos.length]);

    return (
        <main className="bg-white min-h-screen overflow-x-hidden">
            <section className="max-w-6xl mx-auto px-5 sm:px-6 py-20 md:py-24">
                <div className="mb-14 md:mb-20">
                    <p className="text-xs tracking-[0.3em] text-black/45 mb-4">
                        PHOTOGÉNÉSQUE
                    </p>

                    <h1 className="text-4xl sm:text-5xl font-serif leading-tight">
                        {countryData.title}
                    </h1>

                    <p className="mt-4 text-xs tracking-[0.25em] uppercase text-black/35">
                        {countryData.region}
                    </p>
                </div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6 md:gap-8">
                    {countryPhotos.map((src, index) => (
                        <button
                            type="button"
                            key={`${src}-${index}`}
                            onClick={() => setActiveIndex(index)}
                            className="group mb-5 sm:mb-6 md:mb-8 block w-full break-inside-avoid text-left"
                            aria-label={`Open photo ${index + 1}`}
                        >
                            <div className="overflow-hidden bg-black/5 cursor-pointer">
                                <img
                                    src={src}
                                    alt={`${country} photograph ${index + 1}`}
                                    className="w-full h-auto transition duration-700 ease-out group-hover:scale-[1.015] group-hover:opacity-90"
                                    loading="lazy"
                                />
                            </div>

{/*                            <p className="mt-3 text-[11px] tracking-[0.2em] text-black/35">
                                {String(index + 1).padStart(2, "0")}
                            </p>*/}
                        </button>
                    ))}
                </div>
            </section>

            {activeIndex !== null && (
                <div
                    className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 px-4"
                    onClick={() => setActiveIndex(null)}
                >
                    <button
                        type="button"
                        className="absolute top-5 right-6 md:top-8 md:right-10 text-white text-3xl font-light opacity-70 hover:opacity-100 transition cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(null);
                        }}
                        aria-label="Close lightbox"
                    >
                        ×
                    </button>

                    <div className="absolute top-6 left-6 md:top-8 md:left-10 text-white/60 text-xs tracking-[0.3em] uppercase">
                        {country}
                    </div>

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.25em]">
                        {activeIndex + 1} / {countryPhotos.length}
                    </div>

                    <button
                        type="button"
                        className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white text-4xl md:text-5xl font-light opacity-60 hover:opacity-100 transition cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(
                                (activeIndex - 1 + countryPhotos.length) %
                                countryPhotos.length
                            );
                        }}
                        aria-label="Previous photo"
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white text-4xl md:text-5xl font-light opacity-60 hover:opacity-100 transition cursor-pointer"
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex((activeIndex + 1) % countryPhotos.length);
                        }}
                        aria-label="Next photo"
                    >
                        ›
                    </button>

                    <img
                        key={activeIndex}
                        src={countryPhotos[activeIndex]}
                        alt={`${country} photograph ${activeIndex + 1}`}
                        className="max-h-[82vh] max-w-[88vw] object-contain animate-fadeIn shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </main>
    );
}