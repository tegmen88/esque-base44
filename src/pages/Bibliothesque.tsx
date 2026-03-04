import { Link } from "react-router-dom"
import { editions } from "../ts/bibliothequeEditions"

export default function Bibliothesque() {

    return (

        <section className="py-32 bg-white">

            <div className="max-w-6xl mx-auto px-6">

{/*
                <h1 className="text-5xl font-serif mb-20">
                    Bibliothésque
                </h1>
*/}

                <div className="grid md:grid-cols-3 gap-12">

                    {editions.map((edition) => (

                        <Link
                            key={edition.slug}
                            to={`/bibliothesque/${edition.slug}`}
                            className="group text-center"
                        >

                            <div className="overflow-hidden aspect-[3/4] max-w-[260px] mx-auto">

                                <img
                                    src={edition.cover}
                                    alt={edition.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                            </div>

                            <h2 className="mt-4 font-serif text-lg">
                                {edition.title}
                            </h2>

                        </Link>

                    ))}

                </div>

            </div>

        </section>

    )

}