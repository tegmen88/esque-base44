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

    const [numPages, setNumPages] = useState<number>(0)
    const [page, setPage] = useState<number>(1)

    const containerRef = useRef<HTMLDivElement>(null)

    const file = useMemo(() => ({ url: data.pdf }), [data])

    function nextPage() {
        setPage(p => Math.min(p + 2, numPages))
    }

    function prevPage() {
        setPage(p => Math.max(p - 2, 1))
    }

    function toggleFullscreen() {

        if (!containerRef.current) return

        if (!document.fullscreenElement) {
            containerRef.current.requestFullscreen()
        } else {
            document.exitFullscreen()
        }

    }

    useEffect(() => {

        function handleKey(e: KeyboardEvent) {

            if (e.key === "ArrowRight") nextPage()

            if (e.key === "ArrowLeft") prevPage()

            if (e.key === "f") toggleFullscreen()

        }

        window.addEventListener("keydown", handleKey)

        return () => window.removeEventListener("keydown", handleKey)

    }, [numPages])

    return (

        <section className="bg-neutral-100 min-h-screen py-24">

            <div className="max-w-6xl mx-auto text-center">

                <h1 className="text-5xl font-serif mb-16">
                    {data.title}
                </h1>


                {/* READER */}

                <div
                    ref={containerRef}
                    className="relative flex justify-center"
                >


                    {/* LEFT ARROW */}

                    <button
                        onClick={prevPage}
                        className="absolute left-10 top-1/2 -translate-y-1/2 text-3xl opacity-40 hover:opacity-100 transition"
                    >
                        ←
                    </button>


                    {/* BOOK */}

                    <div className="relative bg-white shadow-2xl p-8">


                        {/* FULLSCREEN ICON */}

                        <button
                            onClick={toggleFullscreen}
                            className="absolute top-3 right-3 text-lg opacity-40 hover:opacity-100 transition"
                        >
                            ⛶
                        </button>


                        <Document
                            file={file}
                            onLoadSuccess={(pdf) => setNumPages(pdf.numPages)}
                        >

                            <div className="flex items-center">


                                {/* LEFT PAGE */}

                                <div
                                    onClick={prevPage}
                                    className="cursor-pointer"
                                >
                                    <Page pageNumber={page} width={450} />
                                </div>


                                {/* BOOK GUTTER */}

                                <div className="w-8 bg-gradient-to-r from-black/10 to-transparent" />


                                {/* RIGHT PAGE */}

                                {page + 1 <= numPages && (

                                    <div
                                        onClick={nextPage}
                                        className="cursor-pointer"
                                    >
                                        <Page pageNumber={page + 1} width={450} />
                                    </div>

                                )}

                            </div>

                        </Document>

                    </div>


                    {/* RIGHT ARROW */}

                    <button
                        onClick={nextPage}
                        className="absolute right-10 top-1/2 -translate-y-1/2 text-3xl opacity-40 hover:opacity-100 transition"
                    >
                        →
                    </button>

                </div>


                {/* PAGE INDICATOR */}

                <div className="mt-10 font-serif text-sm opacity-60">
                    {page} / {numPages}
                </div>

            </div>

        </section>

    )
}