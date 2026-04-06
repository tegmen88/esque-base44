import { useState } from "react"

type Props = {
    onSearch?: (value: string) => void
}

export default function SearchA({ onSearch }: Props) {

    const [query, setQuery] = useState("")

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        if (onSearch) {
            onSearch(query)
        }
    }

    return (

        <form
            onSubmit={handleSubmit}
            className="flex items-center"
        >

            <input
                type="text"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border border-black/20 px-3 py-2 text-sm focus:outline-none focus:border-black transition w-40"
            />

        </form>

    )

}