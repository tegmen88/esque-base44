const istanbulBetweenContinents = {
    title: "Istanbul Between Continents",
    city: "istanbul",
    location: "Istanbul, Türkiye",
    year: "2022",

    hero: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/turkey/istanbul/20220517_193114.jpg?q=80&w=1200",

    intro:
        "An exploration of Istanbul, where Byzantine, Ottoman and modern architecture form a layered cityscape between Europe and Asia, shaped by centuries of history and the waters of the Bosphorus.",

    sections: [
        {
            type: "image-text",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/turkey/istanbul/IMG_9115.jpg?q=80&w=1200",
            text: "Istanbul's architectural identity is built through layers of civilizations, where monumental domes, slender minarets, stone façades and wooden houses coexist within the same urban landscape."
        },

        {
            type: "full-image",
            image: "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/turkey/istanbul/20220517_193114.jpg?q=80&w=1200",
            caption: "Domes and minarets rise above a city shaped by the Bosphorus and centuries of architectural transformation."
        },

        {
            type: "two-images",
            images: [
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/turkey/istanbul/20230715_200208.jpg?q=80&w=1200",
                "https://esque-trilogy.s3.eu-north-1.amazonaws.com/photogenesque/turkey/istanbul/20230714_174741.jpg?q=80&w=1200"
            ],
            caption: "Byzantine stone, Ottoman ornament and dense urban streets reveal the architectural layers of Istanbul."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Moving through Istanbul reveals a city continuously shifting between water and land, monument and street, Europe and Asia."
        },

        {
            type: "quote",
            text: "In Istanbul, architecture becomes a bridge between continents, civilizations and time."
        },

        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "",
        },
    ]
}

export default istanbulBetweenContinents