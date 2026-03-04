import { useParams } from "react-router-dom"
import { editions } from "../ts/bibliothequeEditions"

import { Document, Page, pdfjs } from "react-pdf"
import { useState, useMemo, useEffect } from "react"

import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc =
    `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

export default function EditionDetail() {

    const { edition } = useParams()

    const data = editions.find(e => e.slug === edition)

    if (!data) {
        return <div>Edition not found</div>
    }

    const [numPages, setNumPages] = useState<number>(0)
    const [page, setPage] = useState<number>(1)

    const file = useMemo(() => ({ url: data.pdf }), [data])

    function nextPage() {
        setPage(p => Math.min(p + 2, numPages))
    }

    function prevPage() {
        setPage(p => Math.max(p - 2, 1))
    }

    useEffect(() => {

        function handleKey(e: KeyboardEvent) {

            if (e.key === "ArrowRight") {
                nextPage()
            }

            if (e.key === "ArrowLeft") {
                prevPage()
            }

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

                <div className="flex justify-center">

                    <div className="bg-white shadow-2xl p-8">

                        <Document
                            file={file}
                            onLoadSuccess={(pdf) => setNumPages(pdf.numPages)}
                        >

                            <div className="flex gap-6">

                                <Page pageNumber={page} width={450} />

                                {page + 1 <= numPages && (
                                    <Page pageNumber={page + 1} width={450} />
                                )}

                            </div>

                        </Document>

                    </div>

                </div>

                <div className="flex items-center justify-center gap-12 mt-12 text-sm tracking-wide">

                    <button
                        onClick={prevPage}
                        className="border px-6 py-3 flex items-center gap-2 hover:bg-black hover:text-white transition"
                    >
                        ← Prev
                    </button>

                    <span className="font-serif text-lg">
            {page} – {Math.min(page + 1, numPages)} / {numPages}
          </span>

                    <button
                        onClick={nextPage}
                        className="border px-6 py-3 flex items-center gap-2 hover:bg-black hover:text-white transition"
                    >
                        Next →
                    </button>

                </div>

            </div>

        </section>

    )
}