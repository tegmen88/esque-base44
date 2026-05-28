export const photos = {
    albania: { title: "Albania", region: "Southeastern Europe", description: "" },
    china: { title: "China", region: "East Asia", description: "" },
    denmark: { title: "Denmark", region: "Northern Europe", description: "" },
    france: { title: "France", region: "Western Europe", description: "" },
    greece: { title: "Greece", region: "Southern Europe", description: "" },
    indonesia: { title: "Indonesia", region: "Southeast Asia", description: "" },
    italy: { title: "Italy", region: "Southern Europe", description: "" },
    japan: { title: "Japan", region: "East Asia", description: "" },
    maldives: { title: "Maldives", region: "South Asia", description: "" },
    malta: { title: "Malta", region: "Southern Europe", description: "" },
    norway: { title: "Norway", region: "Northern Europe", description: "" },
    saudiarabia: { title: "Saudi Arabia", region: "Middle East", description: "" },
    spain: { title: "Spain", region: "Southern Europe", description: "" },
    sweden: { title: "Sweden", region: "Northern Europe", description: "" },
    taiwan: { title: "Taiwan", region: "East Asia", description: "" },
    turkey: { title: "Turkey", region: "Middle East / Europe", description: "" },
} as const

export type Country = keyof typeof photos