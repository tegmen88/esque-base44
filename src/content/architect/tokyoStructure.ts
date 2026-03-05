const tokyoStructure = {
    title: "Tokyo Structure",
    city: "Tokyo",
    location: "Tokyo, Japan",
    year: "2024",

    hero: "/images/tokyo/hero.jpg",

    intro:
        "Tokyo's architecture balances density and innovation, where structure becomes both infrastructure and aesthetic language.",

    sections: [
        {
            type: "image-text",
            image: "/images/tokyo/1.jpg",
            text: "Metabolist ideas still resonate in Tokyo’s layered architectural landscape."
        },

        {
            type: "full-image",
            image: "/images/tokyo/2.jpg",
            caption: "Vertical density defining Tokyo's skyline."
        },

        {
            type: "two-images",
            images: [
                "/images/tokyo/3.jpg",
                "/images/tokyo/4.jpg"
            ],
            caption: "Contrasts between traditional and futuristic structures."
        },

        {
            type: "quote",
            text: "In Tokyo, architecture evolves as fast as the city itself."
        }
    ]
}

export default tokyoStructure