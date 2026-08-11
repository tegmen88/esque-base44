const maltaGoldenStone = {
    title: "Malta Golden Stone",
    city: "malta",
    location: "Malta",
    year: "2023",

    hero: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/malta/valetta/20231027_170414.jpg?q=80&w=1200",

    intro:
        "An exploration of Malta, where golden limestone, fortified cities and Mediterranean light create an architectural landscape shaped by centuries of history and the sea.",

    sections: [
        {
            type: "image-text",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/malta/valetta/20231025_171047.jpg?q=80&w=1200",
            text: "Malta's architecture is defined by its warm limestone, transforming fortifications, churches, palaces and traditional houses into a remarkably unified urban landscape."
        },

        {
            type: "full-image",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/malta/valetta/20231028_132914.jpg?q=80&w=1200",
            caption: "Golden limestone walls rise above the Mediterranean, giving Malta its distinctive architectural character."
        },

        {
            type: "two-images",
            images: [
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/malta/mdina/20231025_114514.jpg?q=80&w=1200",
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/malta/marsaxlokk/20231026_114434.jpg?q=80&w=1200"
            ],
            caption: "Carved stone façades, enclosed balconies and monumental fortifications reveal the many layers of Maltese architecture."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Moving through Malta reveals fortified streets, monumental stone architecture and intimate spaces shaped by Mediterranean light."
        },

        {
            type: "quote",
            text: "In Malta, golden stone turns history and Mediterranean light into architecture."
        },

        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "",
        },
    ]
}

export default maltaGoldenStone