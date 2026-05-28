type ArchiveFilterBarProps = {
    region: string
    setRegion: (value: string) => void
    regions: string[]
    sort: string
    setSort: (value: string) => void
    search: string
    setSearch: (value: string) => void
}

export default function ArchiveFilterBar({
                                             region,
                                             setRegion,
                                             regions,
                                             sort,
                                             setSort,
                                             search,
                                             setSearch,
                                         }: ArchiveFilterBarProps) {
    return (
        <div className="flex flex-wrap gap-6 mb-16 text-sm">
            <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="border border-black px-4 py-2 bg-white font-serif text-base"
            >
                <option value="All">All regions</option>

                {regions.map((r) => (
                    <option key={r} value={r}>
                        {r}
                    </option>
                ))}
            </select>

            <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-black px-4 py-2 bg-white font-serif text-base"
            >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="alphabetical">A–Z</option>
                <option value="alphabetical-desc">Z–A</option>
            </select>

            <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-black px-4 py-2 bg-white font-serif text-base"
            />
        </div>
    )
}