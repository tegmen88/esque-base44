const milanoGeometry = {
    title: "Milano Geometry",
    city: "milano",
    location: "Milano, Italy",
    year: "2024",

    hero: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1200",

    intro:
        "A study of rationalist architecture in Milan, where proportion, light and material balance create quiet architectural harmony.",

    sections: [
        {
            type: "image-text",
            image: "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?q=80&w=1200",
            text: "Stone surfaces and linear compositions reveal a calm structural rhythm."
        },

        {
            type: "full-image",
            image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1200",
            caption: "Geometry revealed through light and shadow."
        },

        {
            type: "two-images",
            images: [
                "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200",
                "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200"
            ],
            caption: "Material contrasts between stone and glass."
        },

        // 🎬 VIDEO
        {
            type: "video",
            url: "https://www.w3schools.com/html/mov_bbb.mp4",
            caption: "Spatial movement and light interaction."
        },

        {
            type: "quote",
            text: "Rationalism transforms architecture into pure proportion."
        },

        // pdf architecture magazine
        {
            type: "arch-magazine",
            archUrl: "https://www.test.com/html/mov_bbb.pdf",
        },
    ]
}

export default milanoGeometry