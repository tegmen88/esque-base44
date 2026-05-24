export const photos = {
    italy: [
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
    ],
    japan: [
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",

    ],
    sweden: [
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
        "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
        "https://images.pexels.com/photos/4336279/pexels-photo-4336279.jpeg",
        "https://images.pexels.com/photos/5550976/pexels-photo-5550976.jpeg",
    ],
} as const;

export type Country = keyof typeof photos;