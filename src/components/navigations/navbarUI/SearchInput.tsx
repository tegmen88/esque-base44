
import type { RefObject } from "react"
import { Search, X } from "lucide-react"

type SearchInputProps = {
    query: string
    onChange: (value: string) => void
    inputRef: RefObject<HTMLInputElement | null>
}

export default function SearchInput({
                                        query,
                                        onChange,
                                        inputRef,
                                    }: SearchInputProps) {
    return (
        <div className="flex h-[62px] items-center gap-4 border border-black/20 bg-transparent px-5 md:h-[68px]">
            <Search
                size={23}
                strokeWidth={1.5}
                className="shrink-0"
            />

            <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) =>
                    onChange(event.target.value)
                }
                placeholder="Search architecture, photography, publications..."
                aria-label="Search the archive"
                className="min-w-0 flex-1 bg-transparent text-black outline-none placeholder:text-black/50"
                style={{
                    fontFamily:
                        '"Cormorant Garamond", Georgia, serif',
                    fontSize: "clamp(18px, 2vw, 24px)",
                }}
            />

            {query && (
                <button
                    type="button"
                    onClick={() => {
                        onChange("")
                        inputRef.current?.focus()
                    }}
                    className="cursor-pointer text-black/40 transition hover:text-black"
                    aria-label="Clear search"
                >
                    <X size={17} />
                </button>
            )}
        </div>
    )
}
