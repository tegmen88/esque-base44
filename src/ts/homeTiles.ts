
export type HomeTile = {
    title: string;
    label: string;
    description?: string;
    to: string;
    area: string;
    position?: string;
};

export const homeTiles: HomeTile[] = [
    {
        title: "Photogénesque",
        label: "PHOTOGRAPHY",
        description: "Places, journeys and visual stories",
        to: "/photogenesque",
        area: "md:col-span-4 md:row-span-2",
        position: "object-center",
    },
    {
        title: "Our World",
        label: "ÉSQUE",
        description: "A global perspective on travel and culture",
        to: "/about",
        area: "md:col-span-2",
    },
    {
        title: "Architectésque",
        label: "ARCHITECTURE",
        description: "Architecture, spaces and visual form",
        to: "/architectesque",
        area: "md:col-span-6",
    },
    {
        title: "Bibliothésque",
        label: "DIGITAL EDITIONS",
        description: "Digital magazines and visual essays",
        to: "/bibliothesque",
        area: "md:col-span-6",
    },
    {
        title: "The Trilogy",
        label: "EDITORIAL",
        description: "Three collections. One vision.",
        to: "/bibliothesque",
        area: "md:col-span-2",
    },
    {
        title: "Journeys",
        label: "EXPLORE",
        description: "Destinations and inspiration",
        to: "/photogenesque",
        area: "md:col-span-4",
    },
    {
        title: "Our Philosophy",
        label: "DISCOVER",
        description: "Our approach to visual storytelling",
        to: "/about",
        area: "md:col-span-4",
    },
    {
        title: "Contact",
        label: "CONNECT",
        description: "Get in touch",
        to: "/contact",
        area: "md:col-span-4",
    },
];
