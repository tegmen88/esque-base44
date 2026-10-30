
import { useParams, Link } from "react-router-dom"
import { useState, useMemo, useEffect, useRef } from "react"
import type { TouchEvent } from "react"

import { Document, Page, pdfjs } from "react-pdf"

import { getEdition } from "../api/api-edition"
import type { Edition } from "../api/api-edition"
import { editionContent } from "../ts/editionContent"

import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString()

export default function EditionDetail() {
    const { edition } = useParams()

    const [data, setData] = useState<Edition | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    const containerRef = useRef<HTMLDivElement>(null)
    const touchStart = useRef<number | null>(null)

    const [numPages, setNumPages] = useState(0)
    const [page, setPage] = useState(1)
    const [zoom, setZoom] = useState(1)
    const [containerWidth, setContainerWidth] = useState(900)
    const [fullscreen, setFullscreen] = useState(false)

    // FETCH EDITION FROM AWS API

    useEffect(() => {
        let active = true

        setLoading(true)
        setError(false)
        setData(null)
        setNumPages(0)
        setPage(1)
        setZoom(1)
        setFullscreen(false)

        if (!edition) {
            setLoading(false)
            return
        }

        getEdition(edition)
            .then((result) => {
                if (active) {
                    setData(result ?? null)
                }
            })
            .catch((err) => {
                console.error("Edition API error:", err)

                if (active) {
                    setError(true)
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false)
                }
            })

        return () => {
            active = false
        }
    }, [edition])

    const file = useMemo(() => {
        if (!data?.pdf) return null
        return { url: data.pdf }
    }, [data?.pdf])

    const isMobile = containerWidth < 640
    const isTablet = containerWidth >= 640 && containerWidth < 1024

    const pageWidth = fullscreen
        ? isMobile
            ? Math.min(containerWidth * 0.9, 460)
            : isTablet
                ? Math.min(containerWidth * 0.72, 620)
                : (containerWidth * 0.84) / 2
        : isMobile
            ? Math.min(containerWidth * 0.9, 440)
            : isTablet
                ? Math.min(containerWidth * 0.72, 580)
                : (containerWidth * 0.86) / 2

    const pageStep = isMobile || isTablet ? 1 : 2

    function nextPage() {
        setPage((p) => Math.min(p + pageStep, Math.max(numPages, 1)))
    }

    function prevPage() {
        setPage((p) => Math.max(p - pageStep, 1))
    }

    function zoomIn() {
        setZoom((z) => Math.min(z + 0.1, isMobile ? 1.3 : 1.6))
    }

    function zoomOut() {
        setZoom((z) => Math.max(z - 0.1, isMobile ? 0.85 : 0.75))
    }

    // RESPONSIVE READER

    useEffect(() => {
        const element = containerRef.current
        if (!element) return

        const resize = () => {
            setContainerWidth(element.offsetWidth)
        }

        resize()

        const observer = new ResizeObserver(resize)
        observer.observe(element)

        return () => observer.disconnect()
    }, [loading, data])

    // FULLSCREEN SCROLL LOCK

    useEffect(() => {
        const originalOverflow = document.body.style.overflow

        if (fullscreen) {
            document.body.style.overflow = "hidden"
        }

        return () => {
            document.body.style.overflow = originalOverflow
        }
    }, [fullscreen])

    // KEYBOARD NAVIGATION

    useEffect(() => {
        function handleKey(e: KeyboardEvent) {
            const target = e.target

            if (
                target instanceof HTMLInputElement ||
                target instanceof HTMLTextAreaElement ||
                target instanceof HTMLSelectElement
            ) {
                return
            }

            if (e.key === "ArrowRight") {
                setPage((p) =>
                    Math.min(p + pageStep, Math.max(numPages, 1))
                )
            }

            if (e.key === "ArrowLeft") {
                setPage((p) => Math.max(p - pageStep, 1))
            }

            if (e.key === "+") {
                setZoom((z) =>
                    Math.min(z + 0.1, isMobile ? 1.3 : 1.6)
                )
            }

            if (e.key === "-") {
                setZoom((z) =>
                    Math.max(z - 0.1, isMobile ? 0.85 : 0.75)
                )
            }

            if (e.key === "Escape") {
                setFullscreen(false)
            }
        }

        window.addEventListener("keydown", handleKey)

        return () => {
            window.removeEventListener("keydown", handleKey)
        }
    }, [numPages, pageStep, isMobile])

    function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
        touchStart.current = e.touches[0].clientX
    }

    function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
        if (touchStart.current === null) return

        const diff =
            e.changedTouches[0].clientX - touchStart.current

        if (diff > 50) prevPage()
        if (diff < -50) nextPage()

        touchStart.current = null
    }

    // LOADING

    if (loading) {
        return (
            <section className="min-h-screen bg-white flex items-center justify-center">
                <p className="text-sm tracking-wide text-black/40">
                    Loading edition…
                </p>
            </section>
        )
    }

    // API ERROR

    if (error) {
        return (
            <section className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="text-center">
                    <h1 className="font-serif text-4xl mb-6">
                        Could not load edition
                    </h1>

                    <Link
                        to="/bibliothesque"
                        className="text-sm border-b border-black/30 hover:border-black transition"
                    >
                        Back to Bibliothésque
                    </Link>
                </div>
            </section>
        )
    }

    // EDITION NOT FOUND

    if (!data || !file) {
        return (
            <section className="min-h-screen bg-white flex items-center justify-center px-6">
                <div className="text-center">
                    <p className="uppercase tracking-[0.25em] text-[11px] text-black/40 mb-4">
                        {editionContent.brand}
                    </p>

                    <h1 className="font-serif text-4xl mb-6">
                        {editionContent.notFound.title}
                    </h1>

                    <Link
                        to={editionContent.notFound.backLink}
                        className="text-sm tracking-wide border-b border-black/30 hover:border-black transition"
                    >
                        {editionContent.notFound.backText}
                    </Link>
                </div>
            </section>
        )
    }

    return (
        <>
            <section className="bg-white min-h-screen py-14 sm:py-16 md:py-24 overflow-x-hidden">
                <div className="max-w-6xl mx-auto px-4 md:px-6">

                    {/* EDITION HEADER */}

                    <div className="grid grid-cols-12 gap-y-8 md:gap-8 items-start mb-12 md:mb-16">
                        <div className="col-span-12 md:col-span-6">
                            <p className="text-xs tracking-[0.3em] mb-4 text-black/50 uppercase">
                                {editionContent.brand}
                            </p>

                            <h1 className="text-4xl sm:text-5xl font-serif leading-tight">
                                {data.title}
                            </h1>

                            <p className="mt-5 md:mt-6 text-black/60">
                                {data.region} · {data.year}
                            </p>
                        </div>

                        <div className="col-span-12 md:col-span-5 md:col-start-8">
                            <p className="text-base leading-relaxed text-black/70 max-w-md">
                                {data.description}
                            </p>
                        </div>
                    </div>

                    {/* READER / FULLSCREEN */}

                    <div
                        className={
                            fullscreen
                                ? "fixed inset-0 z-[80] bg-[#f8f7f4] overflow-y-auto px-3 sm:px-5 md:px-8 py-5 md:py-8"
                                : ""
                        }
                    >
                        <div className={fullscreen ? "max-w-7xl mx-auto" : ""}>

                            {fullscreen && (
                                <div className="flex items-start justify-between gap-6 mb-5 md:mb-6">
                                    <div>
                                        <p className="text-[10px] tracking-[0.3em] uppercase text-black/40 mb-2">
                                            {editionContent.readerTitle}
                                        </p>

                                        <h2 className="font-serif text-2xl md:text-3xl">
                                            {data.title}
                                        </h2>
                                    </div>

                                    <button
                                        type="button"
                                        aria-label={editionContent.reader.closeFullscreen}
                                        onClick={() => setFullscreen(false)}
                                        className="text-2xl text-black/60 hover:text-black transition cursor-pointer"
                                    >
                                        ×
                                    </button>
                                </div>
                            )}

                            <div className="border border-black/10 bg-[#f8f7f4] shadow-[0_14px_45px_rgba(0,0,0,0.07)] md:shadow-[0_20px_70px_rgba(0,0,0,0.08)]">

                                {/* TOOLBAR */}

                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-black/10 bg-white/90 backdrop-blur-md px-3 sm:px-4 py-3">

                                    <p className="text-[10px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-black/40">
                                        {editionContent.readerTitle}
                                    </p>

                                    <div className="flex flex-wrap items-center justify-between lg:justify-center gap-x-5 gap-y-3 text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.18em] uppercase text-black/45">

                                        <div className="flex items-center gap-4">
                                            <button
                                                type="button"
                                                aria-label={editionContent.reader.zoomOut}
                                                onClick={zoomOut}
                                                className="opacity-60 hover:opacity-100 hover:text-black transition cursor-pointer"
                                            >
                                                −
                                            </button>

                                            <span>{Math.round(zoom * 100)}%</span>

                                            <button
                                                type="button"
                                                aria-label={editionContent.reader.zoomIn}
                                                onClick={zoomIn}
                                                className="opacity-60 hover:opacity-100 hover:text-black transition cursor-pointer"
                                            >
                                                +
                                            </button>
                                        </div>

                                        {!fullscreen && (
                                            <button
                                                type="button"
                                                onClick={() => setFullscreen(true)}
                                                className="opacity-60 hover:opacity-100 hover:text-black transition cursor-pointer"
                                            >
                                                {editionContent.reader.fullscreen}
                                            </button>
                                        )}

                                    </div>
                                </div>

                                {/* PDF DOCUMENT */}

                                <div
                                    ref={containerRef}
                                    className="relative flex justify-center select-none w-full overflow-hidden px-2 sm:px-3 md:px-4 py-4 sm:py-5 md:py-8"
                                    onTouchStart={handleTouchStart}
                                    onTouchEnd={handleTouchEnd}
                                >
                                    <div
                                        onClick={prevPage}
                                        className="absolute left-0 top-0 h-full w-1/3 z-10 cursor-pointer"
                                    />

                                    <div
                                        onClick={nextPage}
                                        className="absolute right-0 top-0 h-full w-1/3 z-10 cursor-pointer"
                                    />

                                    <div className="bg-white px-1 sm:px-2 md:px-5 lg:px-8 py-2 sm:py-3 md:py-6 max-w-full overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.08)] md:shadow-[0_20px_70px_rgba(0,0,0,0.10)]">

                                        <Document
                                            file={file}
                                            loading={
                                                <div className="p-10 md:p-16 text-sm tracking-wide text-black/40">
                                                    {editionContent.reader.loading}
                                                </div>
                                            }
                                            error={
                                                <div className="p-10 md:p-16 text-sm tracking-wide text-black/40">
                                                    {editionContent.reader.error}
                                                </div>
                                            }
                                            onLoadSuccess={(pdf) => {
                                                setNumPages(pdf.numPages)
                                                setPage(1)
                                            }}
                                            onLoadError={(err) => {
                                                console.error("PDF loading error:", err)
                                            }}
                                        >
                                            {isMobile || isTablet ? (
                                                <div className="flex justify-center max-w-full overflow-hidden">
                                                    <Page
                                                        pageNumber={page}
                                                        width={pageWidth}
                                                        scale={zoom}
                                                        renderAnnotationLayer={false}
                                                        renderTextLayer={false}
                                                    />
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-center gap-2 max-w-full overflow-hidden">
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

                                {/* PAGE NAVIGATION */}

                                <div className="border-t border-black/10 py-3 sm:py-4 flex items-center justify-center gap-7 sm:gap-8 text-sm">
                                    <button
                                        type="button"
                                        aria-label={editionContent.reader.previousPage}
                                        onClick={prevPage}
                                        disabled={page <= 1}
                                        className="opacity-40 hover:opacity-100 disabled:opacity-20 transition cursor-pointer"
                                    >
                                        ←
                                    </button>

                                    <span className="tracking-[0.22em] sm:tracking-[0.25em] text-[10px] sm:text-[11px] text-black/45">
                                        {page} / {numPages}
                                    </span>

                                    <button
                                        type="button"
                                        aria-label={editionContent.reader.nextPage}
                                        onClick={nextPage}
                                        disabled={page >= numPages}
                                        className="opacity-40 hover:opacity-100 disabled:opacity-20 transition cursor-pointer"
                                    >
                                        →
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}
