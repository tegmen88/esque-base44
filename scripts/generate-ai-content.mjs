
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    ".."
);

const src = path.join(root, "src");

// Save to public so Vite includes it in every build.
const output = path.join(root, "public", "ai-content.json");

const ARCHITECT_API =
    "https://v6nvf3eu8b.execute-api.eu-north-1.amazonaws.com";

const records = [];

// --------------------------------------------------
// AWS request handling
// --------------------------------------------------

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url) {
    for (let attempt = 0; attempt < 6; attempt++) {
        const response = await fetch(url);

        if (
            response.status !== 429 &&
            response.status < 500
        ) {
            return response;
        }

        if (attempt === 5) {
            return response;
        }

        const retryAfterHeader =
            response.headers.get("retry-after");

        const retryAfter = retryAfterHeader
            ? Number(retryAfterHeader)
            : NaN;

        const delay =
            Number.isFinite(retryAfter) && retryAfter > 0
                ? retryAfter * 1000
                : Math.min(2000 * 2 ** attempt, 30000);

        console.log(
            `HTTP ${response.status}. Retrying in ${delay} ms...`
        );

        await sleep(delay);
    }

    throw new Error("Request failed after retries");
}

// --------------------------------------------------
// Load local TypeScript data
// --------------------------------------------------

function loadModule(relativePath, cache = new Map()) {
    const filename = path.resolve(src, relativePath);

    if (cache.has(filename)) {
        return cache.get(filename);
    }

    const source = ts.sys.readFile(filename);

    if (!source) {
        throw new Error(`File not found: ${filename}`);
    }

    const transpiled = ts.transpileModule(source, {
        fileName: filename,
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ES2022,
        },
    }).outputText;

    const module = { exports: {} };

    cache.set(filename, module.exports);

    const requireLocal = (specifier) => {
        if (
            specifier === "react" ||
            specifier === "react-router-dom"
        ) {
            throw new Error(
                "Unexpected React import in content data"
            );
        }

        if (!specifier.startsWith(".")) {
            throw new Error(
                `Unsupported import: ${specifier}`
            );
        }

        const resolved = path.resolve(
            path.dirname(filename),
            specifier
        );

        const target = resolved.endsWith(".ts")
            ? resolved
            : `${resolved}.ts`;

        return loadModule(
            path.relative(src, target),
            cache
        );
    };

    // Only execute trusted project source files.
    const run = new Function(
        "module",
        "exports",
        "require",
        transpiled
    );

    run(module, module.exports, requireLocal);

    cache.set(filename, module.exports);

    return module.exports;
}

// --------------------------------------------------
// Add searchable record
// --------------------------------------------------

function addRecord(
    type,
    title,
    url,
    description,
    extra = {}
) {
    if (!title || !url) {
        return;
    }

    records.push({
        type,
        title,
        url,
        description: String(description || ""),
        ...extra,
    });
}

// --------------------------------------------------
// Architecture – AWS API Gateway + S3
// --------------------------------------------------

console.log("Loading architecture articles from AWS...");

const response = await fetchWithRetry(
    `${ARCHITECT_API}/architectesque/articles`
);

if (!response.ok) {
    throw new Error(
        `Could not load architecture articles: HTTP ${response.status}`
    );
}

const architectureData = await response.json();

if (!Array.isArray(architectureData.articles)) {
    throw new Error(
        "Invalid architecture articles response"
    );
}

for (const article of architectureData.articles) {
    if (!article.slug) {
        throw new Error(
            "Architecture article is missing its slug"
        );
    }

    const detailResponse = await fetchWithRetry(
        `${ARCHITECT_API}/architectesque/article?slug=${encodeURIComponent(article.slug)}`
    );

    if (!detailResponse.ok) {
        throw new Error(
            `Could not load article ${article.slug}: HTTP ${detailResponse.status}`
        );
    }

    const detailData = await detailResponse.json();
    const project = detailData.article;

    if (!project) {
        throw new Error(
            `Missing article data: ${article.slug}`
        );
    }

    addRecord(
        "project",
        project.title,
        `/architectesque/${article.slug}`,
        [
            project.subtitle,
            project.intro,
            project.architectureNotes,
            project.periodDescription,
            ...(project.sections || []).flatMap(
                (section) => [
                    section.title,
                    section.text,
                    section.caption,
                ]
            ),
        ]
            .filter(Boolean)
            .join(" "),
        {
            location: project.location,
            year: project.year,
            period: project.period,
            styles: project.styles,
            materials: project.materials,
            bestTime: project.bestTime,
        }
    );

    console.log(
        `Loaded architecture article: ${article.slug}`
    );

    // Pause to reduce AWS throttling.
    await sleep(1000);
}

// --------------------------------------------------
// Photography
// --------------------------------------------------

const { photogenesqueCountries } = loadModule(
    "ts/photogenesqueCountriesNew.ts"
);

for (const country of photogenesqueCountries) {
    addRecord(
        "country",
        country.name,
        `/photogenesque/${country.slug}`,
        `Travel photography in ${country.name}, ${country.region}.`,
        {
            region: country.region,
        }
    );
}

// --------------------------------------------------
// Digital editions
// --------------------------------------------------

const { editions } = loadModule(
    "ts/bibliothequeEditions.ts"
);

for (const edition of editions) {
    addRecord(
        "edition",
        edition.title,
        `/bibliothesque/${edition.slug}`,
        edition.description,
        {
            region: edition.region,
            year: edition.year,
        }
    );
}

// --------------------------------------------------
// Main collections
// --------------------------------------------------

const { trilogyLinks } = loadModule(
    "ts/trilogyLinks.ts"
);

for (const collection of trilogyLinks) {
    addRecord(
        "collection",
        collection.title,
        collection.to,
        collection.text
    );
}

// --------------------------------------------------
// Save AI content index
// --------------------------------------------------

await fs.mkdir(
    path.dirname(output),
    {
        recursive: true,
    }
);

await fs.writeFile(
    output,
    JSON.stringify(
        {
            generatedAt: new Date().toISOString(),
            items: records,
        },
        null,
        2
    ),
    "utf8"
);

console.log(
    `Generated public/ai-content.json with ${records.length} items`
);
