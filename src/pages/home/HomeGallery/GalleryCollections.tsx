
import { Link } from "react-router-dom";

import type { HomeTile } from "../../../ts/homeContent";

type Props = {
    tiles: HomeTile[];
};

export default function GalleryCollections({
                                               tiles,
                                           }: Props) {
    return (
        <section
            className="gallery-collections"
            aria-label="Ésque collections"
        >
            <div className="gallery-collections__grid">
                {tiles.map((tile) => (
                    <Link
                        key={tile.to}
                        to={tile.to}
                        className="gallery-card"
                    >
                        {tile.image && (
                            <img
                                src={tile.image}
                                alt=""
                                loading="lazy"
                                className="gallery-card__image"
                            />
                        )}

                        <div className="gallery-card__overlay" />

                        <div className="gallery-card__content">
                            <span className="gallery-card__label">
                                {tile.label}
                            </span>

                            <span className="gallery-card__line" />

                            <h2>{tile.title}</h2>

                            <p>{tile.description}</p>
                        </div>

                        <span
                            className="gallery-card__arrow"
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
