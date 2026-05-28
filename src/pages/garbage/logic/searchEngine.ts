import Fuse from "fuse.js"
import { searchItems } from "../../../ts/old/searchItems.ts"

const fuse = new Fuse(searchItems, {
    keys: ["title", "region", "location"],
    threshold: 0.4
})

export function searchJournal(query: string) {

    const results = fuse.search(query).slice(0,5).map(r => r.item)

    if(results.length === 0){
        return "I couldn't find anything in the journal."
    }

    const titles = results.map(r => r.title).join(", ")

    return `I found these in the archive: ${titles}`
}