import { Link } from "react-router-dom"
import { Chevron } from "./ArchitectureIcons"


type Props = {
    data: any
}


export default function ArchitectureBreadcrumb({
                                                   data
                                               }: Props) {
    return (
        <div className="nav mb-6 flex flex-wrap items-center gap-2 text-[11px] text-black/50">

            <Link
                to="/"
                className="hover:text-black"
            >
                Home
            </Link>

            <Chevron />

            <Link
                to="/architecture"
                className="hover:text-black"
            >
                Destinations
            </Link>

            <Chevron />

            <Link
                to={`/architecture?city=${encodeURIComponent(data.city)}`}
                className="hover:text-black"
            >
                {prettyCity(data.city)}
            </Link>

            <Chevron />

            <span className="text-black/70">
                {data.title}
            </span>

        </div>
    )
}


function prettyCity(value: string) {
    return value
        .split("-")
        .map(
            word =>
                word.charAt(0).toUpperCase() +
                word.slice(1)
        )
        .join(" ")
}