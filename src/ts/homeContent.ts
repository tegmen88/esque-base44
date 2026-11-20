
export type HomeHero = {
    eyebrow: string;
    title: string;
    description: string;
    buttonText: string;
    buttonTo: string;
    image?: string;
};

export type HomeTile = {
    title: string;
    label: string;
    description: string;
    to: string;
    image?: string;
};

export const homeHero: HomeHero = {
    eyebrow: "THE WORLD OF ÉSQUE",
    title: "Culture, Architecture & Photography",
    description:
        "Stories, spaces and perspectives at the intersection of people, place and design.",
    buttonText: "Explore Ésque",
    buttonTo: "/about",
};

export const homeTiles: HomeTile[] = [
    {
        title: "Photogénesque",
        label: "PHOTOGRAPHY",
        description: "Places, journeys and visual stories.",
        to: "/photogenesque",
    },
    {
        title: "Architectésque",
        label: "ARCHITECTURE",
        description: "Architecture, spaces and visual form.",
        to: "/architectesque",
    },
    {
        title: "Bibliothésque",
        label: "DIGITAL EDITIONS",
        description: "Digital magazines and visual essays.",
        to: "/bibliothesque",
    },
];
