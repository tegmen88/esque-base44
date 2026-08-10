const cinqueTerre = {
    title: "Cinque Terre",
    city: "cinque-terre",
    location: "Liguria, Italy",
    year: "2025",

    hero: "?q=80&w=1200",

    intro:
        "An exploration of Cinque Terre, where compact villages, terraced hillsides and colorful buildings adapt to one of Italy's most dramatic coastal landscapes.",

    sections: [
        {
            type: "image-text",
            image: "?q=80&w=1200",
            text: "The villages grow vertically between steep mountains and the Ligurian Sea, creating dense architectural compositions shaped by the limited terrain."
        },

        {
            type: "full-image",
            image: "?q=80&w=1200",
            caption: "Colorful buildings follow the contours of the steep Mediterranean coastline."
        },

        {
            type: "two-images",
            images: [
                "?q=80&w=1200",
                "?q=80&w=1200"
            ],
            caption: "Terraces, narrow passages and tightly grouped façades reveal an architecture adapted to extreme topography."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Movement along the coast reveals the relationship between villages, cultivated terraces, cliffs and the Ligurian Sea."
        },

        {
            type: "quote",
            text: "In Cinque Terre, architecture follows the mountain until the mountain meets the sea."
        },

        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "",
        },
    ]
}

export default cinqueTerre