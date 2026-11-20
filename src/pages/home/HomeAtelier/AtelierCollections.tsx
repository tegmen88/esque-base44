
import { Link } from "react-router-dom";
import type { HomeTile } from "../../../ts/homeContent";

type Props = {
    tiles: HomeTile[];
};

export default function AtelierCollections({
                                               tiles,
                                           }: Props) {
    return (
        <section
            className="atelier-collections"
            aria-label="Ésque collections"
        >
            <div className="atelier-collections__grid">
                {tiles.map((tile) => (
                    <Link
                        key={tile.to}
                        to={tile.to}
                        className="atelier-card"
                    >
                        <div className="atelier-card__image-wrap">
                            {tile.image && (
                                <img
                                    src={tile.image}
                                    alt={tile.title}
                                    loading="lazy"
                                    className="atelier-card__image"
                                />
                            )}
                        </div>

                        <div className="atelier-card__body">
              <span className="atelier-card__label">
                {tile.label}
              </span>

                            <h2>{tile.title}</h2>

                            <p>{tile.description}</p>

                            <span
                                className="atelier-card__arrow"
                                aria-hidden="true"
                            >
                →
              </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
