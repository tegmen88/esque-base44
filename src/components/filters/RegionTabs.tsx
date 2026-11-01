
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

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
    const scrollRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    const [hasOverflow, setHasOverflow] = useState(false)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(false)

    const updateArrows = () => {
        const element = scrollRef.current
        const content = contentRef.current

        if (!element || !content) return

        const overflow =
            content.scrollWidth > element.clientWidth + 2

        setHasOverflow(overflow)
        setCanScrollLeft(overflow && element.scrollLeft > 1)
        setCanScrollRight(
            overflow &&
            element.scrollLeft + element.clientWidth <
            element.scrollWidth - 2
        )
    }

    useEffect(() => {
        const element = scrollRef.current
        const content = contentRef.current

        if (!element || !content) return

        const observer = new ResizeObserver(updateArrows)

        observer.observe(element)
        observer.observe(content)

        updateArrows()

        return () => observer.disconnect()
    }, [regions])

    const scroll = (direction: number) => {
        const element = scrollRef.current
        if (!element) return

        element.scrollBy({
            left: direction * element.clientWidth * 0.7,
            behavior: "smooth",
        })
    }

    return (
        <div className="relative mb-10 md:mb-16 flex w-full items-center gap-4">

            {hasOverflow && (
                <button
                    type="button"
                    onClick={() => scroll(-1)}
                    disabled={!canScrollLeft}
                    aria-label="Previous regions"
                    className="flex h-8 w-5 shrink-0 items-center justify-center text-black transition-opacity hover:opacity-60 disabled:opacity-40"
                >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                </button>
            )}

            <div
                ref={scrollRef}
                onScroll={updateArrows}
                className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                <div
                    ref={contentRef}
                    className="flex w-max flex-nowrap items-center gap-3 md:gap-6 text-xs md:text-sm"
                >
                    {regions.map(region => (
                        <button
                            key={region}
                            type="button"
                            onClick={() => setActiveRegion(region)}
                            className={`shrink-0 whitespace-nowrap pb-2 transition-colors ${
                                activeRegion === region
                                    ? "border-b border-black text-black"
                                    : "text-black/45 hover:text-black"
                            }`}
                        >
                            {region}
                        </button>
                    ))}
                </div>
            </div>

            {hasOverflow && (
                <button
                    type="button"
                    onClick={() => scroll(1)}
                    disabled={!canScrollRight}
                    aria-label="Next regions"
                    className="flex h-8 w-5 shrink-0 items-center justify-center text-black transition-opacity hover:opacity-60 disabled:opacity-40"
                >
                    <ChevronRight size={18} strokeWidth={1.5} />
                </button>
            )}

        </div>
    )
}
