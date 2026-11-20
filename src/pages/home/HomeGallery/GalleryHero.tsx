
import { Link } from "react-router-dom";

import type { HomeHero } from "../../../ts/homeContent";

type Props = {
    hero: HomeHero;
};

export default function GalleryHero({ hero }: Props) {
    return (
        <section
            className="gallery-hero"
            aria-label="Explore Ésque"
        >
            <div className="gallery-hero__visual">
                {hero.image && (
                    <img
                        src={hero.image}
                        alt="Featured Ésque photography"
                        className="gallery-hero__image"
                        fetchPriority="high"
                    />
                )}
            </div>

            <div className="gallery-hero__content">
                <span className="gallery-hero__eyebrow">
                    ÉSQUE
                </span>

                <h1>{hero.title}</h1>

                <span className="gallery-hero__line" />

                <p>{hero.description}</p>

                <Link
                    to={hero.buttonTo}
                    className="gallery-hero__button"
                >
                    <span>{hero.buttonText}</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </div>
        </section>
    );
}
