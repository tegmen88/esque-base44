import { useState, useEffect } from "react"

type Props = {
    open: boolean
    onClose: () => void
    onSearch: (query: string) => void
}

export default function SearchOverlay({ open, onClose, onSearch }: Props) {

    const [query, setQuery] = useState("")

    useEffect(() => {

        function handleKey(e: KeyboardEvent) {
            if (e.key === "Escape") {
                onClose()
            }
        }

        window.addEventListener("keydown", handleKey)

        return () => window.removeEventListener("keydown", handleKey)

    }, [onClose])

/*    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }

        return () => {
            document.body.style.overflow = "auto"
        }
    }, [open])*/

    if (!open) return null

    function handleSubmit(e: React.FormEvent) {

        e.preventDefault()

        const value = query.trim()

        if (!value) return

        onSearch(value)

        onClose()

        setQuery("")
    }

    return (
        <div className="fixed inset-0 bg-[#DBDED5] flex items-start justify-center pt-24 px-6 z-50">

            <button
                onClick={onClose}
                className="absolute top-8 right-8 text-2xl"
            >
                ×
            </button>

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-2xl"
            >

                <input
                    autoFocus
                    type="search"
                    placeholder="Search the journal..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full border-b border-black/30 bg-transparent py-3 text-xl md:text-2xl focus:outline-none"
/*                    onChange={(e) => {

                        const value = e.target.value
                        setQuery(value)

                        if(value.trim().length > 1){
                            onSearch(value)
                        }

                    }}*/
                />

            </form>

        </div>
    )
}