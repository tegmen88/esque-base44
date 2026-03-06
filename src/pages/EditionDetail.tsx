import { useParams } from "react-router-dom"
import { editions } from "../ts/bibliothequeEditions"

import { Document, Page, pdfjs } from "react-pdf"
import { useState, useMemo, useEffect, useRef } from "react"

import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc =
    `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

export default function EditionDetail() {

    const { edition } = useParams()
    const data = editions.find(e => e.slug === edition)

    if (!data) return <div>Edition not found</div>

    const containerRef = useRef<HTMLDivElement>(null)

    const [numPages, setNumPages] = useState<number>(0)
    const [page, setPage] = useState<number>(1)
    const [zoom, setZoom] = useState<number>(1)
    const [containerWidth, setContainerWidth] = useState<number>(900)

    const file = useMemo(() => ({ url: data.pdf }), [data])

    /* ---------------- resize observer (responsive scaling) ---------------- */

    useEffect(() => {

        const resize = () => {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth)
            }
        }

        resize()

        window.addEventListener("resize", resize)

        return () => window.removeEventListener("resize", resize)

    }, [])

    const pageWidth = containerWidth < 900
        ? containerWidth * 0.9
        : (containerWidth * 0.9) / 2
    const isMobile = containerWidth < 768

    /* ---------------- navigation ---------------- */

    function nextPage() {
        setPage(p => Math.min(p + (isMobile ? 1 : 2), numPages))
    }

    function prevPage() {
        setPage(p => Math.max(p - (isMobile ? 1 : 2), 1))
    }


    /* ---------------- keyboard navigation ---------------- */

    useEffect(() => {

        function handleKey(e: KeyboardEvent) {

            if (e.key === "ArrowRight") nextPage()

            if (e.key === "ArrowLeft") prevPage()

            if (e.key === "+") setZoom(z => Math.min(z + 0.1, 2))

            if (e.key === "-") setZoom(z => Math.max(z - 0.1, 0.5))

        }

        window.addEventListener("keydown", handleKey)

        return () => window.removeEventListener("keydown", handleKey)

    }, [numPages])


    /* ---------------- swipe navigation ---------------- */

    const touchStart = useRef<number | null>(null)

    function handleTouchStart(e: React.TouchEvent) {
        touchStart.current = e.touches[0].clientX
    }

    function handleTouchEnd(e: React.TouchEvent) {

        if (touchStart.current === null) return

        const diff = e.changedTouches[0].clientX - touchStart.current

        if (diff > 50) prevPage()

        if (diff < -50) nextPage()

    }


    /* ---------------- fullscreen ---------------- */

    function toggleFullscreen() {

        if (!containerRef.current) return

        if (!document.fullscreenElement) {
            containerRef.current.requestFullscreen()
        } else {
            document.exitFullscreen()
        }

    }


    /* ---------------- zoom controls ---------------- */

    function zoomIn() {
        setZoom(z => Math.min(z + 0.1, 2))
    }

    function zoomOut() {
        setZoom(z => Math.max(z - 0.1, 0.5))
    }


    return (

        <section className="bg-neutral-100 min-h-screen py-24">

            <div className="max-w-6xl mx-auto text-center">

                <h1 className="text-5xl font-serif mb-16">
                    {data.title}
                </h1>


                {/* CONTROLS */}

                <div className="flex justify-center gap-6 mb-8 text-sm">

                    <button onClick={zoomOut}>−</button>

                    <span>{Math.round(zoom * 100)}%</span>

                    <button onClick={zoomIn}>+</button>

                    <button onClick={toggleFullscreen}>⛶</button>

                </div>


                {/* READER */}

                <div
                    ref={containerRef}
                    className="relative flex justify-center select-none"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >

                    {/* LEFT ARROW */}

                    <button
                        onClick={prevPage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl opacity-40 hover:opacity-100 transition z-10"
                    >
                        ←
                    </button>


                    {/* BOOK */}

                    <div className="bg-white shadow-2xl p-2 md:p-6 transition-all duration-300">

                        <Document
                            file={file}
                            loading={<div className="p-20">Loading magazine…</div>}
                            onLoadSuccess={(pdf) => setNumPages(pdf.numPages)}
                        >

                            {/* FIRST PAGE CENTERED One page and double page*/}

{/*                            {page === 1 && numPages > 1 ? (

                                <div className="flex justify-center">

                                    <Page
                                        pageNumber={1}
                                        width={pageWidth}
                                        scale={zoom}
                                        onClick={nextPage}
                                    />

                                </div>

                            ) : (

                                <div className="flex items-center">

                                    <Page
                                        pageNumber={page}
                                        width={pageWidth}
                                        scale={zoom}
                                        onClick={prevPage}
                                    />

                                    <div className="w-8 bg-gradient-to-r from-black/10 to-transparent" />

                                    {page + 1 <= numPages && (

                                        <Page
                                            pageNumber={page + 1}
                                            width={pageWidth}
                                            scale={zoom}
                                            onClick={nextPage}
                                        />

                                    )}

                                </div>

                            )}*/}

{/*                            <div className="flex items-center">

                                <Page
                                    pageNumber={page}
                                    width={pageWidth}
                                    scale={zoom}
                                    onClick={prevPage}
                                />

                                <div className="w-8 bg-gradient-to-r from-black/10 to-transparent" />

                                {page + 1 <= numPages && (

                                    <Page
                                        pageNumber={page + 1}
                                        width={pageWidth}
                                        scale={zoom}
                                        onClick={nextPage}
                                    />

                                )}

                            </div>*/}

                            {isMobile ? (

                                /* MOBILE — single page */

                                <div className="flex justify-center">

                                    <Page
                                        pageNumber={page}
                                        width={containerWidth * 0.9}
                                        scale={zoom}
                                        onClick={nextPage}
                                    />

                                </div>

                            ) : (

                                /* DESKTOP — double page */

                                <div className="flex items-center">

                                    <Page
                                        pageNumber={page}
                                        width={pageWidth}
                                        scale={zoom}
                                        onClick={prevPage}
                                    />

                                    <div className="w-8 bg-gradient-to-r from-black/10 to-transparent" />

                                    {page + 1 <= numPages && (

                                        <Page
                                            pageNumber={page + 1}
                                            width={pageWidth}
                                            scale={zoom}
                                            onClick={nextPage}
                                        />

                                    )}

                                </div>

                            )}

                        </Document>

                    </div>


                    {/* RIGHT ARROW */}

                    <button
                        onClick={nextPage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl opacity-40 hover:opacity-100 transition z-10"
                    >
                        →
                    </button>

                </div>


                {/* PAGE INDICATOR */}

                <div className="mt-10 text-sm opacity-60">

                    {page} / {numPages}

                </div>

            </div>

        </section>

    )
}