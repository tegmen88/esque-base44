const corsicaFortresses = {
    title: "Corsica Fortresses",
    city: "corsica",
    location: "Corsica, France",
    year: "2026",

    hero: "?q=80&w=1200",

    intro:
        "An exploration of Corsica's fortified architecture, where citadels, defensive walls and stone settlements occupy dramatic positions between mountains and the Mediterranean Sea.",

    sections: [
        {
            type: "image-text",
            image: "?q=80&w=1200",
            text: "Corsica's historic fortifications were shaped by strategic geography, using cliffs, elevated terrain and massive stone walls to control access from both land and sea."
        },

        {
            type: "full-image",
            image: "",
            caption: "Fortified settlements rise dramatically above the Mediterranean coastline."
        },

        {
            type: "two-images",
            images: [
                "?q=80&w=1200",
                "?q=80&w=1200"
            ],
            caption: "Stone walls, narrow passages and defensive structures reveal centuries of Mediterranean military architecture."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Moving through Corsica's citadels reveals how defensive architecture was integrated into the island's rugged landscape."
        },

        {
            type: "quote",
            text: "In Corsica, stone fortifications transform geography into architecture."
        },

        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "",
        },
    ]
}

export default corsicaFortresses