import { architectProjects } from "../architectProjects.ts";
import { photosold1 } from "./photosold1.ts";
import { editions } from "../bibliothequeEditions.ts";

export const searchIndex = [
    ...Object.entries(architectProjects).map(([slug, item]) => ({
        type: "project",
        title: item.title,
        url: `/architectesque/${slug}`,
        content: `${item.title} ${item.city} ${item.location} ${item.intro}`,
    })),

    ...Object.entries(photosold1).map(([slug, item]) => ({
        type: "country",
        title: item.title,
        url: `/photogenesque/${slug}`,
        content: `${item.title} ${item.region} ${item.description}`,
    })),

    ...editions.map((item) => ({
        type: "edition",
        title: item.title,
        url: `/bibliotheque/${item.slug}`,
        content: `${item.title} ${item.region} ${item.year} ${item.description}`,
    })),
];