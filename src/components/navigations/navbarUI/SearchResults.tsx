
import { Search } from "lucide-react"
import SearchCard from "./SearchCard"

import type {
    SearchCategory,
    SearchResult,
} from "./searchTypes"

type SearchResultsProps = {
    query: string
    category: SearchCategory
    results: SearchResult[]
    connected: boolean
    loading?: boolean
    onNavigate: () => void
}

export default function SearchResults({
                                          query,
                                          category,
                                          results,
                                          connected,
                                          loading = false,
                                          onNavigate,
                                      }: SearchResultsProps) {
    const searchTerm = query.trim()

    const filteredResults =
        category === "all"
            ? results
            : results.filter(
                (result) => result.category === category
            )

    return (
        <div className="mt-9 border-t border-black/10 pt-7">
            <p className="mb-6 text-[10px] uppercase tracking-[0.3em] text-black/60">
                {searchTerm
                    ? connected
                        ? `${filteredResults.length} results for "${searchTerm}"`
                        : `Search for "${searchTerm}"`
                    : "Explore the archive"}
            </p>

            {connected && !loading && filteredResults.length > 0 ? (
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredResults.map((result) => (
                        <SearchCard
                            key={result.id}
                            result={result}
                            onNavigate={onNavigate}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex min-h-[190px] flex-col items-center justify-center px-4 text-center">
                    <Search
                        size={25}
                        strokeWidth={1}
                        className="mb-5 text-black/30"
                    />

                    <p
                        className="text-2xl text-black/75"
                        style={{
                            fontFamily:
                                '"Cormorant Garamond", Georgia, serif',
                        }}
                    >
                        {loading
                            ? "Searching the archive..."
                            : !connected
                                ? searchTerm
                                    ? "Search results coming soon"
                                    : "Discover Ésque Trilogy"
                                : searchTerm
                                    ? "No results found"
                                    : "Explore the collection"}
                    </p>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-black/45">
                        {!connected
                            ? "Architecture, photography and publications from the Ésque archive."
                            : "Explore architecture, photography and publications."}
                    </p>
                </div>
            )}
        </div>
    )
}
