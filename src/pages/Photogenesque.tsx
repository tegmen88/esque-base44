import { Link } from "react-router-dom";
import {countries} from "../ts/countries.ts";

export default function Photogenesque() {
    return (
        <div className="py-32">
            <h1 className="text-5xl font-serif mb-12">
                Photogenésque
            </h1>

            {/*<div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-12">*/}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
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
                        {/*<h2 className="mt-6 text-lg text-center tracking-wide">{country.name}</h2>*/}
                    </Link>
                ))}
            </div>
        </div>
    );
}