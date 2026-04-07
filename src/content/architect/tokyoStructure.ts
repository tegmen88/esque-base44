const tokyoStructure = {
    title: "Tokyo Structure",
    city: "Tokyo",
    location: "Tokyo, Japan",
    year: "2024",

    hero: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=1200",

    intro:
        "Tokyo's architecture balances density and innovation, where structure becomes both infrastructure and aesthetic language.",

    sections: [
        {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1505069446780-4ef442b5207f?q=80&w=1200",
            text: "Metabolist ideas still resonate in Tokyo’s layered architectural landscape."
        },

        {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1526481280691-3c469e1d1b8f?q=80&w=1200",
            caption: "Vertical density defining Tokyo's skyline."
        },

        {
            type: "two-images",
            images: [
                "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200",
                "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200"
            ],
            caption: "Contrasts between traditional and futuristic structures."
        },

        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Spatial movement and light interaction."
        },

        {
            type: "quote",
            text: "In Tokyo, architecture evolves as fast as the city itself."
        },
        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "https://www.test.com/html/mov_bbb.pdf",
        },
    ]
}

export default tokyoStructure