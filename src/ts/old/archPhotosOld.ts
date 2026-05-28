export const archPhotosOld = {
    "milano-geometry": [
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600",
        "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?q=80&w=1600",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600",
        "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1600",
        "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1600",
    ],

    "berlin-linear": [
        "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1600",
        "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600",
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1600",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600",
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1600",
    ],

    "paris-radial": [
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600",
        "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1600",
        "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1600",
        "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=1600",
        "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1600",
        "https://images.unsplash.com/photo-1499510318569-1a3d67dc3976?q=80&w=1600",
    ],

    "tokyo-structure": [
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600",
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1600",
        "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=1600",
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1600",
        "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?q=80&w=1600",
        "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1600",
    ],
} as const;

export type ArchProjectSlug = keyof typeof archPhotosOld;