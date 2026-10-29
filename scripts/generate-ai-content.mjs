
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    ".."
);

const src = path.join(root, "src");
const output = path.join(root, "dist", "ai-content.json");

const records = [];

function loadModule(relativePath, cache = new Map()) {
    const filename = path.resolve(src, relativePath);

    if (cache.has(filename)) return cache.get(filename);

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
        if (specifier === "react" || specifier === "react-router-dom") {
            throw new Error("Unexpected React import in content data");
        }

        if (!specifier.startsWith(".")) {
            throw new Error(`Unsupported import: ${specifier}`);
        }

        const resolved = path.resolve(
            path.dirname(filename),
            specifier
        );

        const target = resolved.endsWith(".ts")
            ? resolved
            : `${resolved}.ts`;

        return loadModule(path.relative(src, target), cache);
    };

    // Only execute trusted source files from this project.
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

function addRecord(type, title, url, description, extra = {}) {
    if (!title || !url) return;

    records.push({
        type,
        title,
        url,
        description: String(description || ""),
        ...extra,
    });
}

// Architecture
const { architectProjects } = loadModule(
    "ts/architectProjects.ts"
);

for (const [slug, imported] of Object.entries(architectProjects)) {
    const project = imported.default ?? imported;

    addRecord(
        "project",
        project.title,
        `/architectesque/${slug}`,
        [
            project.subtitle,
            project.intro,
            project.architectureNotes,
            project.periodDescription,
            ...(project.sections || [])
                .flatMap((section) => [
                    section.title,
                    section.text,
                    section.caption,
                ]),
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
}

// Photography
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

// Digital editions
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

// Main collections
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

await fs.mkdir(path.dirname(output), {
    recursive: true,
});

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
    `Generated ai-content.json with ${records.length} items`
);
