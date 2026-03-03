import { Link } from "react-router-dom";
import {countries} from "../ts/countries.ts";

export default function Photogenesque() {
    return (
        <div className="py-20">
            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
                {countries.map((country) => (
                    <Link
                        key={country.slug}
                        to={`/photogenesque/${country.slug}`}
                        className="group"
                    >
                        <div className="aspect-[3/4] overflow-hidden">
                            <img
                                src={country.cover}
                                alt={country.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                            />
                        </div>
                        <h2 className="mt-4 text-lg">{country.name}</h2>
                    </Link>
                ))}
            </div>
        </div>
    );
}