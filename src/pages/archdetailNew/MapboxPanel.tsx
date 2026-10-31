
import { useEffect, useRef, useState } from "react"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

type MapPosition = {
    lng: number
    lat: number
    zoom: number
}

type Props = {
    position?: MapPosition
    title: string
}

export default function MapboxPanel({ position, title }: Props) {
    const containerRef = useRef<HTMLDivElement | null>(null)
    const [mapError, setMapError] = useState<string | null>(null)

    const lng = position?.lng
    const lat = position?.lat
    const zoom = position?.zoom

    const token = import.meta.env.VITE_MAPBOX_TOKEN

    useEffect(() => {
        const container = containerRef.current

        if (
            !container ||
            !token ||
            lng === undefined ||
            lat === undefined ||
            zoom === undefined
        ) {
            return
        }

        mapboxgl.accessToken = token

        let map: mapboxgl.Map | null = null
        let resizeObserver: ResizeObserver | null = null
        let frame: number | null = null

        try {
            map = new mapboxgl.Map({
                container,
                style: "mapbox://styles/mapbox/light-v11",
                center: [lng, lat],
                zoom,
                attributionControl: false
            })

            const currentMap = map

            new mapboxgl.Marker({
                color: "#958a73"
            })
                .setLngLat([lng, lat])
                .setPopup(
                    new mapboxgl.Popup({
                        offset: 16
                    }).setText(title)
                )
                .addTo(currentMap)

            currentMap.on("load", () => {
                setMapError(null)
                currentMap.resize()
            })

            currentMap.on("error", (event) => {
                if (event.error) {
                    setMapError(
                        event.error.message || "Mapbox error"
                    )
                }
            })

            resizeObserver = new ResizeObserver(() => {
                currentMap.resize()
            })

            resizeObserver.observe(container)

            frame = requestAnimationFrame(() => {
                currentMap.resize()
            })
        } catch (error: unknown) {
            console.error("Mapbox initialization error:", error)

            const message =
                error instanceof Error
                    ? error.message
                    : "Mapbox could not start"

            queueMicrotask(() => {
                setMapError(message)
            })
        }

        return () => {
            if (frame !== null) {
                cancelAnimationFrame(frame)
            }

            resizeObserver?.disconnect()
            map?.remove()
        }
    }, [lng, lat, zoom, title, token])

    if (!position) {
        return (
            <div className="flex h-full min-h-[232px] w-full items-center justify-center rounded-md bg-[#e4eef0] text-[11px]">
                Map coordinates missing
            </div>
        )
    }

    if (!token) {
        return (
            <div className="flex h-full min-h-[232px] w-full items-center justify-center rounded-md bg-[#e4eef0] text-[11px]">
                VITE_MAPBOX_TOKEN missing
            </div>
        )
    }

    return (
        <div className="relative h-full min-h-[232px] w-full overflow-hidden rounded-md bg-[#e4eef0]">
            <div
                ref={containerRef}
                className="absolute inset-0 h-full w-full"
            />

            {mapError && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#e4eef0] px-5 text-center text-[11px]">
                    {mapError}
                </div>
            )}
        </div>
    )
}
