
import { editions } from "./bibliothequeEditions";

const imagePool = editions
    .map((edition) => edition.cover)
    .filter((cover): cover is string => Boolean(cover));

export function getRandomHomeImages(): string[] {
    const images = [...imagePool];

    for (let i = images.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [images[i], images[j]] = [images[j], images[i]];
    }

    return images;
}
