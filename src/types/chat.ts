export type Message = {
    role: "user" | "bot";
    text: string;
    links?: {
        title: string;
        url?: string;
    }[];
    isComplete?: boolean;
};