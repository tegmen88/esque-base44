
import {
    searchCategories,
    type SearchCategory,
} from "./searchTypes"

type SearchFiltersProps = {
    category: SearchCategory
    onChange: (value: SearchCategory) => void
}

export default function SearchFilters({
                                          category,
                                          onChange,
                                      }: SearchFiltersProps) {
    return (
        <div
            className="mt-6 flex flex-wrap gap-2.5"
            role="group"
            aria-label="Search categories"
        >
            {searchCategories.map((item) => (
                <button
                    key={item.value}
                    type="button"
                    onClick={() => onChange(item.value)}
                    aria-pressed={category === item.value}
                    className={`cursor-pointer rounded-full border px-5 py-2 transition-all duration-300 ${
                        category === item.value
                            ? "border-[#202020] bg-[#202020] text-white"
                            : "border-black/15 bg-transparent text-black/80 hover:border-black/50"
                    }`}
                    style={{
                        fontFamily:
                            '"Cormorant Garamond", Georgia, serif',
                        fontSize: "17px",
                    }}
                >
                    {item.label}
                </button>
            ))}
        </div>
    )
}
