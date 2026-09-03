import { useEffect, useRef } from "react"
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
    const containerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const token = import.meta.env.VITE_MAPBOX_TOKEN

        if (
            !containerRef.current ||
            !token ||
            !position
        ) {
            return
        }

        mapboxgl.accessToken = token

        const map = new mapboxgl.Map({
            container: containerRef.current,
            style: "mapbox://styles/mapbox/light-v11",
            center: [
                position.lng,
                position.lat
            ],
            zoom: position.zoom,
            attributionControl: false
        })


        map.addControl(
            new mapboxgl.NavigationControl({
                showCompass: true,
                showZoom: false
            }),
            "bottom-left"
        )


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


        return () => {
            map.remove()
        }

    }, [
        position?.lng,
        position?.lat,
        position?.zoom,
        title
    ])


    return (
        <div className="relative h-full overflow-hidden rounded-md bg-[#e4eef0]">

            <div
                ref={containerRef}
                className="absolute inset-0"
            />

            {!position && (
                <div className="absolute inset-0 flex items-center justify-center text-[10px]">
                    Map coordinates missing
                </div>
            )}

        </div>
    )
}