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
                    className={`pb-2 inline-block transition ${
                        activeRegion === region
                            ? "border-b border-black text-black"
                            : "text-black/45 hover:text-black"
                    }`}
                >
                    {region}
                </button>
            ))}
        </div>
    )
}