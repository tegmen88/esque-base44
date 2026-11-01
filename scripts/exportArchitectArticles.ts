
import { mkdir, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { architectProjects } from "../src/ts/architectProjects"

async function main() {
    const outputDir = resolve("export/architectesque/articles")

    await mkdir(outputDir, { recursive: true })

    for (const [slug, article] of Object.entries(architectProjects)) {
        const filename = resolve(outputDir, `${slug}.json`)

        await writeFile(
            filename,
            JSON.stringify({ slug, ...article }, null, 2),
            "utf8"
        )

        console.log(`Exported: ${slug}.json`)
    }

    console.log("All architecture articles exported.")
}

main().catch((error) => {
    console.error(error)
    process.exitCode = 1
})
