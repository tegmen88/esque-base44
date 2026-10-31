
import { useEffect, useRef, useState } from "react"
import { ArrowRight, X } from "lucide-react"

import SearchInput from "./SearchInput"
import SearchFilters from "./SearchFilters"
import SearchResults from "./SearchResults"

import type {
    SearchCategory,
    SearchResult,
} from "./searchTypes"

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

    const searchInputRef = useRef<HTMLInputElement>(null)
    const dialogRef = useRef<HTMLDivElement>(null)

    // AWS CONNECTION WILL BE ADDED LATER
    const results: SearchResult[] = []
    const connected = false

    useEffect(() => {
        if (!open) return

        const previousOverflow = document.body.style.overflow
        const previousFocus = document.activeElement

        document.body.style.overflow = "hidden"

        searchInputRef.current?.focus()

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose()
            }

            if (event.key === "Tab") {
                const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
                    'button:not([disabled]), input:not([disabled]), a[href]'
                )

                if (!focusable || focusable.length === 0) return

                const first = focusable[0]
                const last = focusable[focusable.length - 1]

                if (event.shiftKey && document.activeElement === first) {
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

        window.addEventListener("keydown", handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", handleKeyDown)

            if (previousFocus instanceof HTMLElement) {
                previousFocus.focus()
            }
        }
    }, [open, onClose])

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
                    onChange={setQuery}
                    inputRef={searchInputRef}
                />

                {/* CATEGORY FILTERS */}

                <SearchFilters
                    category={category}
                    onChange={setCategory}
                />

                {/* RESULTS */}

                <SearchResults
                    query={query}
                    category={category}
                    results={results}
                    connected={connected}
                    onNavigate={onClose}
                />

                {/* FOOTER */}

                <div className="mt-5 flex items-center justify-center gap-3 border-t border-black/10 pt-6">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-black/50">
                        Explore the collection
                    </span>

                    <ArrowRight
                        size={17}
                        strokeWidth={1.2}
                        className="text-black/50"
                    />
                </div>
            </div>
        </div>
    )
}
