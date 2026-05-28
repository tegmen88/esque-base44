import {architectProjects} from "../../../ts/architectProjects.ts";
import {editions} from "../../../ts/bibliothequeEditions.ts";
import {photogenesqueCountries} from "../../../ts/old/photogenesqueCountries.ts";


export type SearchItem = {
    title: string;
    url: string;
    content: string;
    type: "project" | "edition" | "country";
};

// 🔤 NORMALIZE
function normalize(text: string) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// 🧠 BUILD INDEX
export function buildSearchIndex(): SearchItem[] {
    const items: SearchItem[] = [];

    // ===== PROJECTS =====
    Object.entries(architectProjects).forEach(([slug, p]) => {
        items.push({
            type: "project",
            title: p.title,
            url: `/architectesque/${slug}`,
            content: normalize(
                `${p.title} ${p.city} ${p.location} ${p.intro}`
            )
        });
    });

    // ===== EDITIONS =====
    editions.forEach(e => {
        items.push({
            type: "edition",
            title: e.title,
            url: `/bibliothesque/${e.slug}`,
            content: normalize(
                `${e.title} ${e.region} ${e.year}`
            )
        });
    });

    // ===== COUNTRIES =====
    photogenesqueCountries.forEach(c => {
        items.push({
            type: "country",
            title: c.name,
            url: `/photogenesque/${c.slug}`,
            content: normalize(
                `${c.name} ${c.region}`
            )
        });
    });

    return items;
}