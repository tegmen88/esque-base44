
import { Link } from "react-router-dom";
import { editions } from "../../ts/bibliothequeEditions";

export default function HomeHeroNew() {
    const featured = editions.slice(0, 3);

    const tiles = [
        {
            title: "Photogénesque",
            label: "PHOTOGRAPHY",
            to: "/photogenesque",
            image: featured[0]?.cover,
            area: "md:col-span-4 md:row-span-2",
        },
        {
            title: "Our World",
            label: "ÉSQUE",
            to: "/about",
            image: featured[1]?.cover,
            area: "md:col-span-2",
        },
        {
            title: "Architectésque",
            label: "ARCHITECTURE",
            to: "/architectesque",
            image: featured[2]?.cover,
            area: "md:col-span-6",
        },
        {
            title: "Bibliothésque",
            label: "DIGITAL EDITIONS",
            to: "/bibliothesque",
            image: featured[1]?.cover,
            area: "md:col-span-6",
        },
        {
            title: "The Trilogy",
            label: "EDITORIAL",
            to: "/bibliothesque",
            image: featured[0]?.cover,
            area: "md:col-span-2",
        },
        {
            title: "Journeys",
            label: "EXPLORE",
            to: "/photogenesque",
            image: featured[2]?.cover,
            area: "md:col-span-4",
        },
        {
            title: "Our Philosophy",
            label: "DISCOVER",
            to: "/about",
            image: featured[1]?.cover,
            area: "md:col-span-4",
        },
        {
            title: "Contact",
            label: "CONNECT",
            to: "/contact",
            image: featured[0]?.cover,
            area: "md:col-span-4",
        },
    ];

    return (
        <main className="w-full bg-white">
            <section
                aria-label="Explore Ésque Trilogy"
                className="
          grid grid-cols-1 gap-[3px]
          bg-white
          md:grid-cols-12
          md:auto-rows-[210px]
          xl:auto-rows-[260px]
        "
            >
                {tiles.map((tile) => (
                    <Link
                        key={tile.title}
                        to={tile.to}
                        className={`
              group relative block
              min-h-[290px] overflow-hidden
              bg-[#77736e]
              md:min-h-0
              ${tile.area}
            `}
                    >
                        {tile.image && (
                            <img
                                src={tile.image}
                                alt=""
                                loading="lazy"
                                className="
                  absolute inset-0
                  h-full w-full object-cover
                  transition-transform
                  duration-1000 ease-out
                  group-hover:scale-[1.045]
                "
                            />
                        )}

                        <div
                            className="
                absolute inset-0
                bg-black/30
                transition-colors duration-500
                group-hover:bg-black/45
              "
                        />

                        <div
                            className="
                absolute inset-0
                flex flex-col
                justify-center
                px-7 text-white
                md:px-8
              "
                        >
              <span
                  className="
                  text-[9px]
                  uppercase
                  tracking-[0.22em]
                  text-white/80
                "
              >
                {tile.label}
              </span>

                            <h2
                                className="
                  mt-2 font-serif
                  text-[29px]
                  font-normal leading-tight
                  md:text-[34px]
                "
                            >
                                {tile.title}
                            </h2>

                            <span
                                className="
                  mt-5 text-[10px]
                  uppercase tracking-[0.18em]
                  opacity-0
                  transition-opacity duration-300
                  group-hover:opacity-100
                  group-focus-visible:opacity-100
                "
                            >
                Explore →
              </span>
                        </div>
                    </Link>
                ))}
            </section>
        </main>
    );
}
