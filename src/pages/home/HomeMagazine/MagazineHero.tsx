
import { Link } from "react-router-dom";
import type { HomeHero } from "../../../ts/homeContent";

type Props = {
    hero: HomeHero;
    accentImage?: string;
};

export default function MagazineHero({
                                         hero,
                                         accentImage,
                                     }: Props) {
    return (
        <section
            className="magazine-hero"
            aria-label="Ésque Magazine"
        >
            <div className="magazine-hero__content">
                <div className="magazine-hero__eyebrow-row">
                    <span>ÉSQUE MAGAZINE</span>
                    <span className="magazine-hero__eyebrow-line" />
                </div>

                <h1>{hero.title}</h1>

                <p>{hero.description}</p>

                <Link
                    to={hero.buttonTo}
                    className="magazine-hero__button"
                >
                    <span>{hero.buttonText}</span>
                    <span aria-hidden="true">→</span>
                </Link>
            </div>

            <div className="magazine-hero__composition">
                <span
                    className="magazine-hero__frame"
                    aria-hidden="true"
                />

                <div className="magazine-hero__back-image">
                    {accentImage && (
                        <img
                            src={accentImage}
                            alt=""
                            loading="eager"
                        />
                    )}
                </div>

                <div className="magazine-hero__main-image">
                    {hero.image && (
                        <img
                            src={hero.image}
                            alt="Featured Ésque photography"
                            fetchPriority="high"
                        />
                    )}
                </div>
            </div>
        </section>
    );
}
