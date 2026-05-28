import {editions} from "../bibliothequeEditions.ts";
import {photogenesqueCountries} from "./photogenesqueCountries.ts";
import {architectProjects} from "../architectProjects.ts";


export const searchItems = [

    ...editions.map(e => ({
        type: "edition",
        title: e.title,
        slug: e.slug,
        region: e.region
    })),

    ...photogenesqueCountries.map(c => ({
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