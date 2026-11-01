
import { useEffect, useRef, useState } from "react"
import { ArrowRight, X } from "lucide-react"

import SearchInput from "./SearchInput"
import SearchFilters from "./SearchFilters"
import SearchResults from "./SearchResults"

import type {
    SearchCategory,
    SearchResult,
} from "./searchTypes"

import { searchEsque } from "../../../api/api-search"
import { searchArchitectesque } from "../../../api/api-architectesque"
import { searchBibliothesque } from "../../../api/api-edition"

type SearchOverlayProps = {
    open: boolean
    onClose: () => void
}

export default function SearchOverlay({
                                          open,
                                          onClose,
                                      }: SearchOverlayProps) {
    const [query, setQuery] = useState("")
    const [category, setCategory] =
        useState<SearchCategory>("all")

    const [results, setResults] = useState<SearchResult[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const searchInputRef = useRef<HTMLInputElement>(null)
    const dialogRef = useRef<HTMLDivElement>(null)

    const connected = true

    // GLOBAL SEARCH — ALL THREE CATEGORIES

    useEffect(() => {
        if (!open || !query.trim()) {
            return
        }

        const controller = new AbortController()

        const timeout = window.setTimeout(async () => {
            // ARCHITECTESQUE — AWS S3 ARTICLES

            let architectResults: SearchResult[] = []
            let architectError = false

            if (
                category === "all" ||
                category === "architectesque"
            ) {
                try {
                    architectResults = await searchArchitectesque(
                        query,
                        controller.signal
                    )
                } catch (err) {
                    if (controller.signal.aborted) return

                    console.error(
                        "Architectésque search error:",
                        err
                    )
                    architectError = true
                }
            }

            if (controller.signal.aborted) return

            // BIBLIOTHESQUE — AWS EDITIONS

            let bibliothequeResults: SearchResult[] = []
            let bibliothequeError = false

            if (
                category === "all" ||
                category === "bibliothesque"
            ) {
                try {
                    bibliothequeResults =
                        await searchBibliothesque(query)
                } catch (err) {
                    if (controller.signal.aborted) return

                    console.error(
                        "Bibliothésque search error:",
                        err
                    )
                    bibliothequeError = true
                }
            }

            if (controller.signal.aborted) return

            // PHOTOGENESQUE — EXISTING AWS SEARCH

            let awsResults: SearchResult[] = []
            let awsError = false

            try {
                const response = await searchEsque(
                    query,
                    category,
                    controller.signal
                )

                if (controller.signal.aborted) return

                awsResults = response.results
            } catch (err) {
                if (controller.signal.aborted) return

                console.error("AWS search error:", err)
                awsError = true
            }

            if (controller.signal.aborted) return

            // MERGE RESULTS AND REMOVE DUPLICATES

            const combined = [
                ...architectResults,
                ...bibliothequeResults,
                ...awsResults,
            ]

            const uniqueResults = Array.from(
                new Map(
                    combined.map((result) => [
                        `${result.category}:${result.url}`,
                        result,
                    ])
                ).values()
            )

            setResults(uniqueResults)

            if (
                awsError ||
                bibliothequeError ||
                architectError
            ) {
                setError(
                    "Some search results could not be loaded."
                )
            } else {
                setError(null)
            }

            setLoading(false)
        }, 350)

        return () => {
            window.clearTimeout(timeout)
            controller.abort()
        }
    }, [open, query, category])

    // FOCUS, ESCAPE AND SCROLL LOCK

    useEffect(() => {
        if (!open) return

        const previousOverflow =
            document.body.style.overflow

        const previousFocus = document.activeElement

        document.body.style.overflow = "hidden"

        searchInputRef.current?.focus()

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose()
            }

            if (event.key === "Tab") {
                const focusable =
                    dialogRef.current?.querySelectorAll<HTMLElement>(
                        'button:not([disabled]), input:not([disabled]), a[href]'
                    )

                if (!focusable || focusable.length === 0) {
                    return
                }

                const first = focusable[0]
                const last = focusable[focusable.length - 1]

                if (
                    event.shiftKey &&
                    document.activeElement === first
                ) {
                    event.preventDefault()
                    last.focus()
                } else if (
                    !event.shiftKey &&
                    document.activeElement === last
                ) {
                    event.preventDefault()
                    first.focus()
                }
            }
        }

        window.addEventListener(
            "keydown",
            handleKeyDown
        )

        return () => {
            document.body.style.overflow =
                previousOverflow

            window.removeEventListener(
                "keydown",
                handleKeyDown
            )

            if (previousFocus instanceof HTMLElement) {
                previousFocus.focus()
            }
        }
    }, [open, onClose])

    // SEARCH INPUT HANDLER

    const handleQueryChange = (value: string) => {
        setQuery(value)
        setResults([])
        setError(null)
        setLoading(Boolean(value.trim()))
    }

    const handleCategoryChange = (
        value: SearchCategory
    ) => {
        setCategory(value)
        setResults([])
        setError(null)
        setLoading(Boolean(query.trim()))
    }

    if (!open) return null

    return (
        <div
            className="fixed inset-0 z-[100] overflow-y-auto bg-black/55 px-4 py-10 backdrop-blur-[3px] sm:px-6 md:py-20"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label="Search Ésque Trilogy"
                className="relative mx-auto w-full max-w-[1100px] rounded-[5px] border border-black/10 bg-[#F6F4F0] px-6 py-8 shadow-[0_25px_100px_rgba(0,0,0,0.18)] sm:px-10 md:px-12 md:py-11"
            >
                {/* HEADER */}

                <div className="mb-9 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.35em] sm:text-[13px]">
                        <span className="font-medium">
                            Search
                        </span>

                        <span className="text-black/50">
                            Ésque Trilogy
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer transition-opacity hover:opacity-50"
                        aria-label="Close search"
                    >
                        <X
                            size={23}
                            strokeWidth={1.4}
                        />
                    </button>
                </div>

                {/* SEARCH INPUT */}

                <SearchInput
                    query={query}
                    onChange={handleQueryChange}
                    inputRef={searchInputRef}
                />

                {/* CATEGORY FILTERS */}

                <SearchFilters
                    category={category}
                    onChange={handleCategoryChange}
                />

                {/* ERROR */}

                {error && (
                    <p
                        role="alert"
                        className="mt-5 text-sm text-red-700"
                    >
                        {error}
                    </p>
                )}

                {/* RESULTS */}

                <SearchResults
                    query={query}
                    category={category}
                    results={results}
                    connected={connected}
                    loading={loading}
                    onNavigate={onClose}
                />

                {/* FOOTER */}


                <button
                    type="button"
                    onClick={() => {
                        onClose()
                        window.location.assign("/")
                    }}
                    className="mt-5 flex w-full cursor-pointer items-center justify-center gap-3 border-t border-black/10 pt-6 transition-opacity hover:opacity-60"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-black/50">
                        Explore the collection
                    </span>

                    <ArrowRight
                        size={17}
                        strokeWidth={1.2}
                        className="text-black/50"
                    />
                </button>

            </div>
        </div>
    )
}
