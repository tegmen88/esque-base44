const corsicaFortresses = {
    title: "Corsica Fortresses",
    city: "corsica",
    location: "Corsica, France",
    year: "2026",

    hero: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/france/corsica/calvi/20260610_153255.jpg?q=80&w=1200",

    intro:
        "An exploration of Corsica's fortified architecture, where citadels, defensive walls and stone settlements occupy dramatic positions between mountains and the Mediterranean Sea.",

    sections: [
        {
            type: "image-text",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/france/corsica/bonifacio/20260605_104825.jpg?q=80&w=1200",
            text: "Corsica's historic fortifications were shaped by strategic geography, using cliffs, elevated terrain and massive stone walls to control access from both land and sea."
        },

        {
            type: "full-image",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/france/corsica/bonifacio/20260604_151733+(1).jpg?q=80&w=1200",
            caption: "Fortified settlements rise dramatically above the Mediterranean coastline."
        },

        {
            type: "two-images",
            images: [
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/france/corsica/bastia/20260612_193351.jpg?q=80&w=1200",
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/france/corsica/lilerousse/20260611_115128.jpg?q=80&w=1200"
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