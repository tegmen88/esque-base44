import { useSearchParams, Link } from "react-router-dom"
import Fuse from "fuse.js"
import { searchItems } from "../../../../ts/old/searchItems.ts"

export default function SearchPage() {

    const [params] = useSearchParams()
    const query = params.get("q") || ""

    const fuse = new Fuse(searchItems, {
        keys: ["title", "region", "location"],
        threshold: 0.4
    })

    const results = query
        ? fuse.search(query).map(r => r.item)
        : []

    const projects = results.filter(r => r.type === "project")
    const countries = results.filter(r => r.type === "country")
    const editions = results.filter(r => r.type === "edition")

    return (
        <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">

            <h1 className="text-3xl mb-12">
                Results for "{query}"
            </h1>

            {projects.length > 0 && (
                <div className="mb-12">
                    <h2 className="text-xl mb-6">Architecture</h2>

                    {projects.map(item => (
                        <Link
                            key={item.slug}
                            to={`/architectesque/${item.slug}`}
                            className="block hover:opacity-60"
                        >
                            {item.title}
                        </Link>
                    ))}
                </div>
            )}

            {countries.length > 0 && (
                <div className="mb-12">
                    <h2 className="text-xl mb-6">Countries</h2>

                    {countries.map(item => (
                        <Link
                            key={item.slug}
                            to={`/photogenesque/${item.slug}`}
                            className="block hover:opacity-60"
                        >
                            {item.title}
                        </Link>
                    ))}
                </div>
            )}

            {editions.length > 0 && (
                <div>
                    <h2 className="text-xl mb-6">Editions</h2>

                    {editions.map(item => (
                        <Link
                            key={item.slug}
                            to={`/bibliothesque/${item.slug}`}
                            className="block hover:opacity-60"
                        >
                            {item.title}
                        </Link>
                    ))}
                </div>
            )}

            {results.length === 0 && (
                <p className="opacity-60">No results found.</p>
            )}

        </div>
    )
}