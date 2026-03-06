import {editions} from "./bibliothequeEditions.ts";
import {countries} from "./countries.ts";
import {architectProjects} from "./architectProjects.ts";


export const searchItems = [

    ...editions.map(e => ({
        type: "edition",
        title: e.title,
        slug: e.slug,
        region: e.region
    })),

    ...countries.map(c => ({
        type: "country",
        title: c.name,
        slug: c.slug,
        region: c.region
    })),

    ...Object.entries(architectProjects).map(([slug, project]) => ({
        type: "project",
        title: project.title,
        slug,
        location: project.location
    }))

]