
import { Link } from "react-router-dom";
import { editions } from "../../ts/bibliothequeEditions";

type Tile = {
    title: string;
    label: string;
    description?: string;
    to: string;
    image?: string;
    area: string;
    position?: string;
};

export default function HomeHeroNew() {
    const images = editions
        .map((edition) => edition.cover)
        .filter((cover): cover is string => Boolean(cover));

    const getImage = (index: number) =>
        images.length > 0 ? images[index % images.length] : undefined;

    const tiles: Tile[] = [
        {
            title: "Photogénesque",
            label: "PHOTOGRAPHY",
            description: "Places, journeys and visual stories",
            to: "/photogenesque",
            image: getImage(0),
            area: "md:col-span-4 md:row-span-2",
            position: "object-center",
        },
        {
            title: "Our World",
            label: "ÉSQUE",
            description: "A global perspective on travel and culture",
            to: "/about",
            image: getImage(1),
            area: "md:col-span-2",
        },
        {
            title: "Architectésque",
            label: "ARCHITECTURE",
            description: "Architecture, spaces and visual form",
            to: "/architectesque",
            image: getImage(2),
            area: "md:col-span-6",
        },
        {
            title: "Bibliothésque",
            label: "DIGITAL EDITIONS",
            description: "Digital magazines and visual essays",
            to: "/bibliothesque",
            image: getImage(3),
            area: "md:col-span-6",
        },
        {
            title: "The Trilogy",
            label: "EDITORIAL",
            description: "Three collections. One vision.",
            to: "/bibliothesque",
            image: getImage(4),
            area: "md:col-span-2",
        },
        {
            title: "Journeys",
            label: "EXPLORE",
            description: "Destinations and inspiration",
            to: "/photogenesque",
            image: getImage(5),
            area: "md:col-span-4",
        },
        {
            title: "Our Philosophy",
            label: "DISCOVER",
            description: "Our approach to visual storytelling",
            to: "/about",
            image: getImage(6),
            area: "md:col-span-4",
        },
        {
            title: "Contact",
            label: "CONNECT",
            description: "Get in touch",
            to: "/contact",
            image: getImage(7),
            area: "md:col-span-4",
        },
    ];

    return (
        <main className="w-full bg-white">
            <section
                aria-label="Explore Ésque Trilogy"
                className="
          grid w-full grid-cols-1
          gap-[3px] bg-white
          md:grid-cols-12
          md:auto-rows-[260px]
          lg:auto-rows-[310px]
          xl:auto-rows-[360px]
        "
            >
                {tiles.map((tile, index) => (
                    <Link
                        key={tile.title}
                        to={tile.to}
                        className={`
              group relative block
              h-[340px] overflow-hidden
              bg-[#77736e]
              sm:h-[420px]
              md:h-auto
              ${tile.area}
            `}
                    >
                        {tile.image && (
                            <img
                                src={tile.image}
                                alt=""
                                loading={index === 0 ? "eager" : "lazy"}
                                className={`
                  absolute inset-0
                  h-full w-full
                  object-cover
                  ${tile.position || "object-center"}
                  transition-transform
                  duration-1000 ease-out
                  group-hover:scale-[1.045]
                `}
                            />
                        )}

                        {/* Förbättrad kontrast */}
                        <div
                            className="
                absolute inset-0
                bg-gradient-to-t
                from-black/70
                via-black/25
                to-black/10
                transition-opacity
                duration-500
                group-hover:opacity-90
              "
                        />

                        {/* Textinnehåll */}
                        <div
                            className="
                absolute inset-0
                flex flex-col
                justify-end
                p-7 text-white
                md:p-8
                xl:p-10
              "
                        >
              <span
                  className="
                  text-[9px]
                  font-medium uppercase
                  tracking-[0.24em]
                  text-white/85
                "
              >
                {tile.label}
              </span>

                            <h2
                                className="
                  mt-3 font-serif
                  text-[30px]
                  font-normal
                  leading-[1.1]
                  tracking-[-0.025em]
                  md:text-[34px]
                  xl:text-[42px]
                "
                            >
                                {tile.title}
                            </h2>

                            {tile.description && (
                                <p
                                    className="
                    mt-3 max-w-[290px]
                    text-[12px]
                    leading-relaxed
                    text-white/85
                    md:text-[13px]
                  "
                                >
                                    {tile.description}
                                </p>
                            )}

{/*                            <span
                                aria-hidden="true"
                                className="
                  mt-5 inline-block
                  w-fit text-[23px]
                  font-light
                  transition-transform
                  duration-300
                  group-hover:translate-x-2
                "
                            >
                →
              </span>*/}
                        </div>
                    </Link>
                ))}
            </section>
        </main>
    );
}
