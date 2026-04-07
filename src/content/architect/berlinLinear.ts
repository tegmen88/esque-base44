const berlinLinear = {
    title: "Berlin Linear",
    city: "Berlin",
    location: "Berlin, Germany",
    year: "2024",

    hero: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200",

    intro:
        "An exploration of Berlin's brutalist language, where concrete mass and strict geometry define a powerful urban rhythm.",

    sections: [
        {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200",
            text: "Brutalist forms emphasize weight and repetition, revealing a structural honesty typical of Berlin’s architectural landscape."
        },

        {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
            caption: "Linear perspectives emphasizing monumental structure."
        },

        {
            type: "two-images",
            images: [
                "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200",
                "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200"
            ],
            caption: "Material textures and structural rhythm."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Spatial movement and light interaction."
        },

        {
            type: "quote",
            text: "Concrete becomes expressive when geometry is disciplined."
        },
        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "https://www.test.com/html/mov_bbb.pdf",
        },
    ]
}

export default berlinLinear