import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";

import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken =
    import.meta.env.VITE_MAPBOX_TOKEN;

export default function AboutMap() {

    const mapContainer = useRef<HTMLDivElement | null>(null);

    const mapRef = useRef<mapboxgl.Map | null>(null);

    useEffect(() => {

        if (!mapContainer.current || mapRef.current) return;

        mapRef.current = new mapboxgl.Map({

            container: mapContainer.current,

            style: "mapbox://styles/mapbox/light-v11",

            center: [18.0686, 59.3293], // Stockholm

            zoom: 10,

            attributionControl: false,

            interactive: true

        });

        const map = mapRef.current;

        map.scrollZoom.disable();

        map.dragRotate.disable();

        map.touchZoomRotate.disableRotation();

        map.on("load", () => {

            // WATER
            if (map.getLayer("water")) {

                map.setPaintProperty(
                    "water",
                    "fill-color",
                    "#d9ddd4"
                );

            }

            // LAND
            if (map.getLayer("background")) {

                map.setPaintProperty(
                    "background",
                    "background-color",
                    "#f5f3ee"
                );

            }

            // ROADS
            const roadLayers = [
                "road-primary",
                "road-secondary-tertiary",
                "road-street",
                "road-minor"
            ];

            roadLayers.forEach((layer) => {

                if (map.getLayer(layer)) {

                    map.setPaintProperty(
                        layer,
                        "line-color",
                        "#d7d2c8"
                    );

                }

            });

            // LABELS
            const labelLayers = [
                "settlement-label",
                "settlement-subdivision-label",
                "country-label",
                "state-label",
                "water-point-label",
                "water-line-label"
            ];

            labelLayers.forEach((layer) => {

                if (map.getLayer(layer)) {

                    map.setPaintProperty(
                        layer,
                        "text-color",
                        "#6f6b63"
                    );

                }

            });

        });

        return () => {

            map.remove();

            mapRef.current = null;

        };

    }, []);

    return (

        <div className="relative">

            {/* MAP */}

            <div
                ref={mapContainer}
                className="
                    w-full

                    h-[42vh]
                    sm:h-[48vh]
                    md:h-[54vh]

                    border
                    border-black/10

                    overflow-hidden

                    shadow-[0_20px_70px_rgba(0,0,0,0.06)]
                "
            />

            {/* OVERLAY */}

{/*            <div className="
                absolute
                top-4
                left-4

                bg-white/75
                backdrop-blur-md

                px-4
                py-3

                border
                border-black/10
            ">

                <p className="
                    text-[10px]
                    tracking-[0.24em]
                    uppercase
                    text-black/35
                    mb-2
                ">
                    Stockholm
                </p>

                <p className="
                    text-sm
                    text-black/60
                    leading-relaxed
                ">
                    59.3293° N<br />
                    18.0686° E
                </p>

            </div>*/}

        </div>

    );

}