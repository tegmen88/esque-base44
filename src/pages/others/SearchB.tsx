import { useState } from "react";
import { z } from "zod";

const searchSchema = z.object({
    query: z.string().min(1, "Skriv något"),
});

export default function SearchB() {

    const [query, setQuery] = useState("");
    const [error, setError] = useState("");

    function handleSearch(e: React.FormEvent) {
        e.preventDefault();

        const result = searchSchema.safeParse({ query });

        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        setError("");
        console.log("Söker efter:", query);
    }

    return (
        <form onSubmit={handleSearch}>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
            />

            <button type="submit">Search</button>

            {error && <p>{error}</p>}
        </form>
    );
}