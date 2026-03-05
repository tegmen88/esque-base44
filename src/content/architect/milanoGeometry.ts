const milanoGeometry = {
    title: "Milano Geometry",
    city: "Milano",
    location: "Milano, Italy",
    year: "2024",
    hero: "/images/milano/hero.jpg",

    intro:
        "A study of rationalist architecture in Milan, where proportion, light and material balance create quiet architectural harmony.",

    sections: [
        {
            type: "image-text",
            image: "/images/milano/1.jpg",
            text: "Stone surfaces and linear compositions reveal a calm structural rhythm."
        },

        {
            type: "full-image",
            image: "/images/milano/2.jpg",
            caption: "Geometry revealed through light and shadow."
        },

        {
            type: "two-images",
            images: [
                "/images/milano/3.jpg",
                "/images/milano/4.jpg"
            ],
            caption: "Material contrasts between stone and glass."
        },

        {
            type: "quote",
            text: "Rationalism transforms architecture into pure proportion."
        }
    ]
}

export default milanoGeometry