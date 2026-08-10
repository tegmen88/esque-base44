const materaCaves = {
    title: "Matera Caves",
    city: "matera",
    location: "Matera, Basilicata, Italy",
    year: "2026",

    hero: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/italy/puglia/matera/20260806_114829.jpg?q=80&w=1200",


    intro:
        "An exploration of Matera and its ancient Sassi, where architecture is carved into limestone and buildings, caves and streets merge into a layered urban landscape.",

    sections: [
        {
            type: "image-text",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/italy/puglia/matera/20260806_124539.jpg?q=80&w=1200",
            text: "Matera's architecture developed through excavation as much as construction, with cave dwellings extending deep into the limestone beneath the visible stone façades."
        },

        {
            type: "full-image",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/italy/puglia/matera/20260806_121051.jpg?q=80&w=1200",
            caption: "The Sassi form a dense landscape of stone dwellings, terraces and pathways shaped by the natural terrain."
        },

        {
            type: "two-images",
            images: [
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/italy/puglia/matera/20260806_132630.jpg?q=80&w=1200",
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/italy/puglia/matera/20260806_120839.jpg?q=80&w=1200"
            ],
            caption: "Carved interiors and weathered limestone surfaces reveal the close relationship between architecture and geology."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Moving through Matera reveals layers of caves, stairways, courtyards and buildings extending across the ancient landscape."
        },

        {
            type: "quote",
            text: "In Matera, architecture is not placed upon the landscape — it is carved from it."
        },

        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "",
        },
    ]
}

export default materaCaves