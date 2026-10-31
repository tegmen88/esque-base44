
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import {
    searchCategoryLabels,
    type SearchResult,
} from "./searchTypes"

type SearchCardProps = {
    result: SearchResult
    onNavigate: () => void
}

export default function SearchCard({
                                       result,
                                       onNavigate,
                                   }: SearchCardProps) {
    return (
        <Link
            to={result.url}
            onClick={onNavigate}
            className="group block min-w-0"
        >
            <div className="aspect-[1.45] overflow-hidden bg-black/5">
                <img
                    src={result.image}
                    alt={result.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
            </div>

            <div className="pt-3">
                <p className="mb-1.5 text-[9px] uppercase tracking-[0.25em] text-black/55">
                    {searchCategoryLabels[result.category]}
                </p>

                <div className="flex items-center justify-between gap-3">
                    <h3
                        className="text-[20px] leading-tight text-black"
                        style={{
                            fontFamily:
                                '"Cormorant Garamond", Georgia, serif',
                        }}
                    >
                        {result.title}
                    </h3>

                    <ArrowRight
                        size={19}
                        strokeWidth={1.2}
                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    />
                </div>

                {(result.location || result.subtitle) && (
                    <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-black/45">
                        {result.location || result.subtitle}
                    </p>
                )}
            </div>
        </Link>
    )
}
