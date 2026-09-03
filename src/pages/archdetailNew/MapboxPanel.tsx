import { useEffect, useRef, useState } from "react"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"


type Props = {
    position?: {
        lng: number
        lat: number
        zoom: number
    }

    title: string
}


export default function MapboxPanel({
                                        position,
                                        title
                                    }: Props) {
    console.log(
        "MAPBOX PANEL RENDER:",
        position,
        title
    )

    const containerRef = useRef<HTMLDivElement | null>(null)

    const [error, setError] = useState<string | null>(null)


    useEffect(() => {
        const container = containerRef.current
        const token = import.meta.env.VITE_MAPBOX_TOKEN


        console.log(
            "MAPBOX TOKEN EXISTS:",
            !!token
        )

        console.log(
            "MAPBOX POSITION:",
            position
        )

        console.log(
            "MAPBOX CONTAINER:",
            container
        )


        if (!container) {
            setError("Map container missing")
            return
        }


        if (!token) {
            setError("VITE_MAPBOX_TOKEN missing")
            return
        }


        if (!position) {
            setError("Map coordinates missing")
            return
        }


        try {
            mapboxgl.accessToken = token


            const map = new mapboxgl.Map({
                container: container,

                style:
                    "mapbox://styles/mapbox/light-v11",

                center: [
                    position.lng,
                    position.lat
                ],

                zoom:
                position.zoom,

                attributionControl:
                    false
            })


            console.log(
                "MAPBOX MAP CREATED:",
                map
            )


            const marker =
                new mapboxgl.Marker({
                    color: "#958a73"
                })
                    .setLngLat([
                        position.lng,
                        position.lat
                    ])
                    .setPopup(
                        new mapboxgl.Popup({
                            offset: 16
                        }).setText(title)
                    )
                    .addTo(map)


            console.log(
                "MAPBOX MARKER CREATED:",
                marker
            )


            map.on("load", () => {
                console.log(
                    "MAPBOX LOADED"
                )

                setError(null)

                map.resize()
            })


            map.on("error", event => {
                console.error(
                    "MAPBOX ERROR:",
                    event.error
                )

                if (event.error) {
                    setError(
                        event.error.message ||
                        "Mapbox error"
                    )
                }
            })


            const resizeObserver =
                new ResizeObserver(() => {
                    map.resize()
                })


            resizeObserver.observe(
                container
            )


            const frame =
                requestAnimationFrame(() => {
                    map.resize()
                })


            return () => {
                console.log(
                    "MAPBOX CLEANUP"
                )

                cancelAnimationFrame(
                    frame
                )

                resizeObserver.disconnect()

                map.remove()
            }

        } catch (err) {
            console.error(
                "MAPBOX INIT ERROR:",
                err
            )

            setError(
                err instanceof Error
                    ? err.message
                    : "Mapbox could not start"
            )
        }

    }, [
        position?.lng,
        position?.lat,
        position?.zoom,
        title
    ])


    if (!position) {
        return (
            <div className="flex h-full min-h-[232px] w-full items-center justify-center rounded-md bg-[#e4eef0] text-[11px]">
                Map coordinates missing
            </div>
        )
    }


    return (
        <div className="relative h-full min-h-[232px] w-full overflow-hidden rounded-md bg-[#e4eef0]">

            <div
                ref={containerRef}
                className="absolute inset-0 h-full w-full"
            />


            {error && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#e4eef0] px-5 text-center text-[11px]">
                    {error}
                </div>
            )}

        </div>
    )
}