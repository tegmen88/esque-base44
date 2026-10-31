
import MapboxPanel from "./MapboxPanel"

import {
    PinIcon,
    CalendarIcon,
    LayersIcon
} from "./ArchitectureIcons"

type Props = {
    data: {
        location: string
        year: string | number
        hero: string
        title: string
        detailImage?: string
        map?: {
            lng: number
            lat: number
            zoom: number
        }
    }
    imageText?: {
        image?: string
    }
}

export default function ArchitectureHero({
                                             data,
                                             imageText
                                         }: Props) {
    return (
        <>
            {/* META */}

            <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] text-black/55">

                <span className="flex items-center gap-2">
                    <PinIcon />
                    {data.location}
                </span>

                <span>•</span>

                <span className="flex items-center gap-2">
                    <CalendarIcon />
                    {data.year}
                </span>

                <span>•</span>

                <span className="flex items-center gap-2">
                    <LayersIcon />
                    Architecture Guide
                </span>

            </div>

            {/* HERO */}

            <div className="mt-6 grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,2.72fr)_minmax(185px,.96fr)]">

                <div className="h-[470px] overflow-hidden rounded-md">
                    <img
                        src={data.hero}
                        alt={data.title}
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="grid h-[470px] grid-rows-[230px_232px] gap-2">

                    <div className="overflow-hidden rounded-md">
                        <img
                            src={
                                data.detailImage ||
                                imageText?.image ||
                                data.hero
                            }
                            alt={`${data.title} detail`}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <MapboxPanel
                        position={data.map}
                        title={data.title}
                    />

                </div>
            </div>
        </>
    )
}
