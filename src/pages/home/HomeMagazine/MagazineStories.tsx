
import { Link } from "react-router-dom";
import type { HomeTile } from "../../../ts/homeContent";

type Props = {
    tiles: HomeTile[];
};

export default function MagazineStories({
                                            tiles,
                                        }: Props) {
    const [featured, ...secondary] = tiles;

    if (!featured) return null;

    return (
        <section
            className="magazine-stories"
            aria-label="Explore Ésque stories"
        >
            <Link
                to={featured.to}
                className="magazine-feature"
            >
                <div className="magazine-feature__image">
                    {featured.image && (
                        <img
                            src={featured.image}
                            alt=""
                            loading="lazy"
                        />
                    )}
                </div>

                <div className="magazine-feature__content">
                    <span className="magazine-story__category">
                        {featured.title}
                    </span>

                    <h2>Places, Light and Perspectives</h2>

                    <p>{featured.description}</p>

                    <span
                        className="magazine-feature__arrow"
                        aria-hidden="true"
                    >
                        →
                    </span>
                </div>
            </Link>

            <div className="magazine-secondary">
                {secondary.map((tile) => (
                    <Link
                        key={tile.to}
                        to={tile.to}
                        className="magazine-secondary__item"
                    >
                        <div className="magazine-secondary__image">
                            {tile.image && (
                                <img
                                    src={tile.image}
                                    alt=""
                                    loading="lazy"
                                />
                            )}
                        </div>

                        <div className="magazine-secondary__content">
                            <span className="magazine-story__category">
                                {tile.title}
                            </span>

                            <h2>
                                {tile.to === "/architectesque"
                                    ? "Form, Space and Design"
                                    : "Ideas, Books and Perspectives"}
                            </h2>

                            <p>{tile.description}</p>
                        </div>

                        <span
                            className="magazine-secondary__arrow"
                            aria-hidden="true"
                        >
                            →
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
}
