import { buildSearchIndex } from "./buildSearchIndex.ts";

const INDEX = buildSearchIndex();

// 🔤 normalize
function normalize(text: string) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// ✂️ split query
function tokenize(text: string) {
    return normalize(text).split(/\s+/).filter(Boolean);
}

// 🧠 simple fuzzy (Levenshtein light)
function fuzzyIncludes(text: string, word: string) {
    if (text.includes(word)) return true;

    // allow 1 char missing
    for (let i = 0; i < word.length; i++) {
        const variant = word.slice(0, i) + word.slice(i + 1);
        if (text.includes(variant)) return true;
    }

    return false;
}

// 🌍 semantic hints (EXTREMT kraftfullt för liten kod)
const semanticMap: Record<string, string[]> = {
    mediterranean: ["italy", "greece", "spain"],
    scandinavian: ["sweden", "denmark", "norway"],
    asian: ["japan", "china", "taiwan"],
    arabic: ["arabesque", "middle east"],
    modernism: ["berlin", "tokyo", "paris"],
};

// 🧠 scoring
function scoreItem(item: any, words: string[]) {
    let score = 0;

    for (const w of words) {
        // 🎯 title = heavy weight
        if (item.title.toLowerCase().includes(w)) {
            score += 6;
        }

        // 📄 content
        if (item.content.includes(w)) {
            score += 3;
        }

        // 🔍 fuzzy
        if (fuzzyIncludes(item.content, w)) {
            score += 2;
        }

        // 🌍 semantic boost
        const related = semanticMap[w];
        if (related) {
            for (const r of related) {
                if (item.content.includes(r)) {
                    score += 2;
                }
            }
        }
    }

    return score;
}

export function searchContent(query: string) {
    const words = tokenize(query);

    const results = INDEX
        .map(item => ({
            ...item,
            score: scoreItem(item, words)
        }))
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

    return results;
}

/*
searchContent(query) // för denna
vectorSearch(query) //för aws i framtiden byt ut
*/
