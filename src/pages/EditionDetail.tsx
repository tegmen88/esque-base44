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

    /* ---------------- responsive ---------------- */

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

    const isMobile = containerWidth < 768

    const pageWidth = isMobile
        ? containerWidth * 0.9
        : (containerWidth * 0.9) / 2

    /* ---------------- navigation ---------------- */

    function nextPage() {
        setPage(p => Math.min(p + (isMobile ? 1 : 2), numPages))
    }

    function prevPage() {
        setPage(p => Math.max(p - (isMobile ? 1 : 2), 1))
    }

    /* ---------------- keyboard ---------------- */

    useEffect(() => {

        function handleKey(e: KeyboardEvent) {

            if (e.key === "ArrowRight") nextPage()
            if (e.key === "ArrowLeft") prevPage()

            if (e.key === "+") setZoom(z => Math.min(z + 0.1, 2))
            if (e.key === "-") setZoom(z => Math.max(z - 0.1, 0.5))

        }

        window.addEventListener("keydown", handleKey)
        return () => window.removeEventListener("keydown", handleKey)

    }, [numPages, isMobile])

    /* ---------------- swipe ---------------- */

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

    /* ---------------- UI ---------------- */

    return (

        <section className="bg-white min-h-screen py-24">

            <div className="max-w-6xl mx-auto text-center">

{/*                <h1 className="text-5xl font-serif mb-20">
                    {data.title}
                </h1>*/}

                {/* READER */}
                <div
                    ref={containerRef}
                    className="relative flex justify-center select-none"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >

                    {/* CLICK ZONES (Apple style navigation) */}

                    <div
                        onClick={prevPage}
                        className="absolute left-0 top-0 h-full w-1/3 z-10 cursor-pointer"
                    />

                    <div
                        onClick={nextPage}
                        className="absolute right-0 top-0 h-full w-1/3 z-10 cursor-pointer"
                    />

                    {/* BOOK */}

                    <div className="bg-white px-2 md:px-10 py-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

                        <Document
                            file={file}
                            loading={<div className="p-20">Loading magazine…</div>}
                            onLoadSuccess={(pdf) => setNumPages(pdf.numPages)}
                        >

                            {isMobile ? (

                                /* 📱 MOBILE */

                                <div className="flex justify-center">

                                    <Page
                                        pageNumber={page}
                                        width={containerWidth * 0.9}
                                        scale={zoom}
                                    />

                                </div>

                            ) : (

                                /* 💻 DESKTOP */

                                <div className="flex items-center justify-center gap-2">

                                    <Page
                                        pageNumber={page}
                                        width={pageWidth}
                                        scale={zoom}
                                    />

                                    {page + 1 <= numPages && (
                                        <Page
                                            pageNumber={page + 1}
                                            width={pageWidth}
                                            scale={zoom}
                                        />
                                    )}

                                </div>

                            )}

                        </Document>

                    </div>

                </div>

                {/* FOOTER */}

                <div className="mt-12 flex items-center justify-center gap-8 text-sm">

                    <button
                        onClick={prevPage}
                        className="opacity-50 hover:opacity-100 transition"
                    >
                        ←
                    </button>

                    <span className="tracking-widest text-xs opacity-60">
            {page} / {numPages}
          </span>

                    <button
                        onClick={nextPage}
                        className="opacity-50 hover:opacity-100 transition"
                    >
                        →
                    </button>

                </div>

            </div>

        </section>

    )
}