
import { Link } from "react-router-dom";
import type { HomeHero } from "../../../ts/homeContent";

type Props = {
    hero: HomeHero;
};

export default function AtelierHero({ hero }: Props) {
    return (
        <section
            className="atelier-hero"
            aria-label="Explore Ésque"
        >
            <div className="atelier-hero__visual">
                {hero.image && (
                    <img
                        src={hero.image}
                        alt="Featured Ésque photography"
                        className="atelier-hero__image"
                        fetchPriority="high"
                    />
                )}
            </div>

            <div className="atelier-hero__content">
        <span className="atelier-hero__eyebrow">
          {hero.eyebrow}
        </span>

                <span className="atelier-hero__line" />

                <h1>{hero.title}</h1>

                <p>{hero.description}</p>

                <Link
                    to={hero.buttonTo}
                    className="atelier-hero__button"
                >
                    <span>{hero.buttonText}</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </div>
        </section>
    );
}
