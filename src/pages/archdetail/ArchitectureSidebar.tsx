import type { ReactNode } from "react"

import {
    PeriodIcon,
    StyleIcon,
    SidebarPinIcon,
    MaterialsIcon,
    BestTimeIcon,
    ArrowIcon
} from "./ArchitectureIcons"


type ArchitectureData = {
    period?: string
    periodDescription?: string
    styles?: string
    city?: string
    materials?: string
    bestTime?: string
    architectureNotes?: string
    architectureNotesUrl?: string
}


type Props = {
    data: ArchitectureData
}


export default function ArchitectureSidebar({
                                                data
                                            }: Props) {
    return (
        <div className="self-start border-l border-black/10 pl-5">

            <SidebarItem
                icon={<PeriodIcon />}
                title="Period"
            >
                <strong>
                    {data.period}
                </strong>

                {data.periodDescription && (
                    <p className="mt-2! mb-0! max-w-none!">
                        {data.periodDescription}
                    </p>
                )}
            </SidebarItem>


            <SidebarItem
                icon={<StyleIcon />}
                title="Styles"
            >
                {data.styles}
            </SidebarItem>


            <SidebarItem
                icon={<SidebarPinIcon />}
                title="City"
            >
                {prettyCity(data.city)}
            </SidebarItem>


            <SidebarItem
                icon={<MaterialsIcon />}
                title="Typical materials"
            >
                {data.materials}
            </SidebarItem>


            <SidebarItem
                icon={<BestTimeIcon />}
                title="Best time to visit"
                last
            >
                {data.bestTime}
            </SidebarItem>


            {/* NOTES */}

            <div className="mt-5 rounded-md bg-[#f5f3ee] p-4">

                <h3 className="m-0! text-[11px] font-semibold">
                    Architecture notes
                </h3>

                <p className="mt-3! mb-0! max-w-none! text-[10px]">
                    {data.architectureNotes}
                </p>

                {data.architectureNotesUrl ? (
                    <a
                        href={data.architectureNotesUrl}
                        className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold"
                    >
                        Read more
                        <ArrowIcon />
                    </a>
                ) : (
                    <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold">
                    </span>
                )}

            </div>

        </div>
    )
}


/* ============================================================= */
/* SIDEBAR ITEM */
/* ============================================================= */

function SidebarItem({
                         icon,
                         title,
                         children,
                         last = false
                     }: {
    icon: ReactNode
    title: string
    children: ReactNode
    last?: boolean
}) {
    return (
        <div
            className={`
                py-4
                ${last ? "" : "border-b border-black/10"}
            `}
        >
            <div className="grid grid-cols-[26px_1fr] gap-3">

                <div className="text-[#9b927e]">
                    {icon}
                </div>

                <div>
                    <h3 className="m-0! text-[10.5px] font-semibold">
                        {title}
                    </h3>

                    <div className="mt-2.5 text-[10px] leading-relaxed text-black/65">
                        {children}
                    </div>
                </div>

            </div>
        </div>
    )
}


function prettyCity(value?: string) {
    if (!value) {
        return ""
    }

    return value
        .split("-")
        .map(
            word =>
                word.charAt(0).toUpperCase() +
                word.slice(1)
        )
        .join(" ")
}