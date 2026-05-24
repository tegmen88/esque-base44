import { useParams, Link } from "react-router-dom";
import { editions } from "../ts/bibliothequeEditions";

import { Document, Page, pdfjs } from "react-pdf";
import { useState, useMemo, useEffect, useRef } from "react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc =
    `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function EditionDetail() {
    const { edition } = useParams();
    const data = editions.find((e) => e.slug === edition);

    const containerRef = useRef<HTMLDivElement>(null);
    const touchStart = useRef<number | null>(null);

    const [numPages, setNumPages] = useState<number>(0);
    const [page, setPage] = useState<number>(1);
    const [zoom, setZoom] = useState<number>(1);
    const [containerWidth, setContainerWidth] = useState<number>(900);

    const file = useMemo(() => {
        if (!data) return null;
        return { url: data.pdf };
    }, [data]);

    useEffect(() => {
        const resize = () => {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth);
            }
        };

        resize();
        window.addEventListener("resize", resize);

        return () => window.removeEventListener("resize", resize);
    }, []);

    if (!data || !file) {
        return (
            <section className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="text-center">
                    <p className="uppercase tracking-[0.25em] text-[11px] text-black/40 mb-4">
                        Bibliothésque
                    </p>

                    <h1 className="font-serif text-4xl mb-6">
                        Edition not found
                    </h1>

                    <Link
                        to="/bibliothesque"
                        className="text-sm tracking-wide border-b border-black/30 hover:border-black transition"
                    >
                        Back to Bibliothésque
                    </Link>
                </div>
            </section>
        );
    }

    const isMobile = containerWidth < 768;

    const pageWidth = isMobile
        ? Math.min(containerWidth * 0.94, 520)
        : (containerWidth * 0.88) / 2;

    function nextPage() {
        setPage((p) => Math.min(p + (isMobile ? 1 : 2), numPages));
    }

    function prevPage() {
        setPage((p) => Math.max(p - (isMobile ? 1 : 2), 1));
    }

    function zoomIn() {
        setZoom((z) => Math.min(z + 0.1, 1.6));
    }

    function zoomOut() {
        setZoom((z) => Math.max(z - 0.1, 0.75));
    }

    useEffect(() => {
        function handleKey(e: KeyboardEvent) {
            if (e.key === "ArrowRight") nextPage();
            if (e.key === "ArrowLeft") prevPage();
            if (e.key === "+") zoomIn();
            if (e.key === "-") zoomOut();
        }

        window.addEventListener("keydown", handleKey);

        return () => window.removeEventListener("keydown", handleKey);
    }, [numPages, isMobile]);

    function handleTouchStart(e: React.TouchEvent) {
        touchStart.current = e.touches[0].clientX;
    }

    function handleTouchEnd(e: React.TouchEvent) {
        if (touchStart.current === null) return;

        const diff = e.changedTouches[0].clientX - touchStart.current;

        if (diff > 50) prevPage();
        if (diff < -50) nextPage();

        touchStart.current = null;
    }

    return (
        <section className="bg-white min-h-screen py-20 md:py-24">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <div className="text-center mb-10 md:mb-12">
                    <p className="uppercase tracking-[0.25em] text-[11px] text-black/40 mb-4">
                        Bibliothésque Edition
                    </p>

                    <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-black/95 mb-4">
                        {data.title}
                    </h1>

                    <p className="text-sm sm:text-base text-black/50 max-w-xl mx-auto leading-7">
                        {data.region} · {data.year}
                    </p>
                </div>

                <div
                    ref={containerRef}
                    className="relative flex justify-center select-none"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <div
                        onClick={prevPage}
                        className="absolute left-0 top-0 h-full w-1/3 z-10 cursor-w-resize"
                    />

                    <div
                        onClick={nextPage}
                        className="absolute right-0 top-0 h-full w-1/3 z-10 cursor-e-resize"
                    />

                    <div className="bg-white px-2 md:px-8 py-4 md:py-6 shadow-[0_20px_70px_rgba(0,0,0,0.10)]">
                        <Document
                            file={file}
                            loading={
                                <div className="p-16 text-sm tracking-wide text-black/40">
                                    Loading edition…
                                </div>
                            }
                            error={
                                <div className="p-16 text-sm tracking-wide text-black/40">
                                    Could not load PDF.
                                </div>
                            }
                            onLoadSuccess={(pdf) => {
                                setNumPages(pdf.numPages);
                                setPage(1);
                            }}
                        >
                            {isMobile ? (
                                <div className="flex justify-center">
                                    <Page
                                        pageNumber={page}
                                        width={pageWidth}
                                        scale={zoom}
                                        renderAnnotationLayer={false}
                                        renderTextLayer={false}
                                    />
                                </div>
                            ) : (
                                <div className="flex items-center justify-center gap-2">
                                    <Page
                                        pageNumber={page}
                                        width={pageWidth}
                                        scale={zoom}
                                        renderAnnotationLayer={false}
                                        renderTextLayer={false}
                                    />

                                    {page + 1 <= numPages && (
                                        <Page
                                            pageNumber={page + 1}
                                            width={pageWidth}
                                            scale={zoom}
                                            renderAnnotationLayer={false}
                                            renderTextLayer={false}
                                        />
                                    )}
                                </div>
                            )}
                        </Document>
                    </div>
                </div>

                <div className="mt-10 flex items-center justify-center gap-8 text-sm">
                    <button
                        onClick={prevPage}
                        disabled={page <= 1}
                        className="opacity-40 hover:opacity-100 disabled:opacity-20 transition"
                    >
                        ←
                    </button>

                    <span className="tracking-[0.25em] text-[11px] text-black/45">
                        {page} / {numPages}
                    </span>

                    <button
                        onClick={nextPage}
                        disabled={page >= numPages}
                        className="opacity-40 hover:opacity-100 disabled:opacity-20 transition"
                    >
                        →
                    </button>
                </div>

                <div className="mt-8 flex items-center justify-center gap-5 text-xs text-black/40">
                    <button onClick={zoomOut} className="hover:text-black transition">
                        Zoom −
                    </button>

                    <span>{Math.round(zoom * 100)}%</span>

                    <button onClick={zoomIn} className="hover:text-black transition">
                        Zoom +
                    </button>
                </div>
            </div>
        </section>
    );
}