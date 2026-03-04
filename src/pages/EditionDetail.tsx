import { useParams } from "react-router-dom"
import { editions } from "../ts/bibliothequeEditions"

import { Document, Page, pdfjs } from "react-pdf"
import { useState } from "react"

import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc =
    `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

export default function EditionDetail() {

    const { edition } = useParams()

    const data = editions.find(e => e.slug === edition)

    const [numPages, setNumPages] = useState<number>(0)
    const [page, setPage] = useState<number>(1)

    if (!data) {
        return <div>Edition not found</div>
    }

    return (

        <section className="bg-neutral-100 min-h-screen py-24">

            <div className="max-w-6xl mx-auto text-center">

                <h1 className="text-5xl font-serif mb-16">
                    {data.title}
                </h1>

                <div className="flex justify-center">

                    <div className="bg-white shadow-2xl p-6">

                        <Document
                            file={{ url: data.pdf }}
                            onLoadSuccess={(pdf) => setNumPages(pdf.numPages)}
                        >

                            <div className="flex gap-4">

                                <Page pageNumber={page} width={450} />

                                {page + 1 <= numPages && (
                                    <Page pageNumber={page + 1} width={450} />
                                )}

                            </div>

                        </Document>

                    </div>

                </div>

                <div className="flex justify-center gap-8 mt-12">

                    <button
                        onClick={() => setPage(p => Math.max(p - 2, 1))}
                        className="px-4 py-2 border"
                    >
                        Prev
                    </button>

                    <span>
            {page} / {numPages}
          </span>

                    <button
                        onClick={() => setPage(p => Math.min(p + 2, numPages))}
                        className="px-4 py-2 border"
                    >
                        Next
                    </button>

                </div>

            </div>

        </section>

    )
}