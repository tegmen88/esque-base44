type RegionTabsProps = {
    activeRegion: string
    setActiveRegion: (value: string) => void
    regions: string[]
}

export default function RegionTabs({
                                       activeRegion,
                                       setActiveRegion,
                                       regions,
                                   }: RegionTabsProps) {
    return (
        <div className="flex flex-wrap gap-3 md:gap-6 mb-10 md:mb-16 text-xs md:text-sm">
            {regions.map((region) => (
                <button
                    key={region}
                    onClick={() => setActiveRegion(region)}
                    className={`px-2 py-1 md:px-3 md:py-1 transition ${
                        activeRegion === region
                            ? "border-b border-black"
                            : "opacity-50 hover:opacity-100"
                    }`}
                >
                    {region}
                </button>
            ))}
        </div>
    )
}