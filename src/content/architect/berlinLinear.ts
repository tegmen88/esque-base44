const berlinLinear = {
    title: "Berlin Linear",
    city: "Berlin",
    location: "Berlin, Germany",
    year: "2024",

    hero: "/images/berlin/hero.jpg",

    intro:
        "An exploration of Berlin's brutalist language, where concrete mass and strict geometry define a powerful urban rhythm.",

    sections: [
        {
            type: "image-text",
            image: "/images/berlin/1.jpg",
            text: "Brutalist forms emphasize weight and repetition, revealing a structural honesty typical of Berlin’s architectural landscape."
        },

        {
            type: "full-image",
            image: "/images/berlin/2.jpg",
            caption: "Linear perspectives emphasizing monumental structure."
        },

        {
            type: "two-images",
            images: [
                "/images/berlin/3.jpg",
                "/images/berlin/4.jpg"
            ],
            caption: "Material textures and structural rhythm."
        },

        {
            type: "quote",
            text: "Concrete becomes expressive when geometry is disciplined."
        }
    ]
}

export default berlinLinear