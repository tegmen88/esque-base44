export const photosold1 = {
    italy: {
        title: "Italy",
        region: "Southern Europe",
        description:
            "A slow visual journey through warm facades, narrow streets and fragments of everyday life shaped by light, texture and history.",
        images: [
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
            "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        ],
    },

    japan: {
        title: "Japan",
        region: "East Asia 日本",
        description:
            "A photographic study of silence, movement and contrast — where urban density, soft light and cultural rhythm meet in quiet moments.",
        images: [
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
            "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        ],
    },

    sweden: {
        title: "Sweden",
        region: "Northern Europe",
        description:
            "An archive of northern atmosphere, restrained color and spatial calm — observing landscapes, streets and everyday stillness.",
        images: [
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
            "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
            "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
            "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
            "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
        ],
    },
} as const;

export type Country = keyof typeof photosold1;