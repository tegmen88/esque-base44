var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/shared/search/searchContent.ts
var searchContent_exports = {};
__export(searchContent_exports, {
  searchContent: () => searchContent
});
module.exports = __toCommonJS(searchContent_exports);

// src/content/architect/milanoGeometry.ts
var milanoGeometry = {
  title: "Milano Geometry",
  city: "Milano",
  location: "Milano, Italy",
  year: "2024",
  hero: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1200",
  intro: "A study of rationalist architecture in Milan, where proportion, light and material balance create quiet architectural harmony.",
  sections: [
    {
      type: "image-text",
      image: "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?q=80&w=1200",
      text: "Stone surfaces and linear compositions reveal a calm structural rhythm."
    },
    {
      type: "full-image",
      image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1200",
      caption: "Geometry revealed through light and shadow."
    },
    {
      type: "two-images",
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200"
      ],
      caption: "Material contrasts between stone and glass."
    },
    // 🎬 VIDEO
    {
      type: "video",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      caption: "Spatial movement and light interaction."
    },
    {
      type: "quote",
      text: "Rationalism transforms architecture into pure proportion."
    }
  ]
};
var milanoGeometry_default = milanoGeometry;

// src/content/architect/berlinLinear.ts
var berlinLinear = {
  title: "Berlin Linear",
  city: "Berlin",
  location: "Berlin, Germany",
  year: "2024",
  hero: "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1200",
  intro: "An exploration of Berlin's brutalist language, where concrete mass and strict geometry define a powerful urban rhythm.",
  sections: [
    {
      type: "image-text",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200",
      text: "Brutalist forms emphasize weight and repetition, revealing a structural honesty typical of Berlin\u2019s architectural landscape."
    },
    {
      type: "full-image",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200",
      caption: "Linear perspectives emphasizing monumental structure."
    },
    {
      type: "two-images",
      images: [
        "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1200",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200"
      ],
      caption: "Material textures and structural rhythm."
    },
    // 🎬 VIDEO
    {
      type: "video",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      caption: "Spatial movement and light interaction."
    },
    {
      type: "quote",
      text: "Concrete becomes expressive when geometry is disciplined."
    }
  ]
};
var berlinLinear_default = berlinLinear;

// src/content/architect/parisRadial.ts
var parisRadial = {
  title: "Paris Radial",
  city: "Paris",
  location: "Paris, France",
  year: "2024",
  hero: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200",
  intro: "Paris reveals a city organized through radial axes, where boulevards and perspectives converge into monumental urban compositions.",
  sections: [
    {
      type: "image-text",
      image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1200",
      text: "The Haussmannian city introduces symmetry and long perspectives that organize urban life."
    },
    {
      type: "full-image",
      image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1200",
      caption: "Urban geometry expanding through radial boulevards."
    },
    {
      type: "two-images",
      images: [
        "https://images.unsplash.com/photo-1499510318569-1a3d67dc3976?q=80&w=1200",
        "https://images.unsplash.com/photo-1499510318569-1a3d67dc3976?q=80&w=1200"
      ],
      caption: "Stone facades and repetitive balconies."
    },
    {
      type: "video",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      caption: "Spatial movement and light interaction."
    },
    {
      type: "quote",
      text: "Paris is a city designed to be experienced through perspective."
    }
  ]
};
var parisRadial_default = parisRadial;

// src/content/architect/tokyoStructure.ts
var tokyoStructure = {
  title: "Tokyo Structure",
  city: "Tokyo",
  location: "Tokyo, Japan",
  year: "2024",
  hero: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?q=80&w=1200",
  intro: "Tokyo's architecture balances density and innovation, where structure becomes both infrastructure and aesthetic language.",
  sections: [
    {
      type: "image-text",
      image: "https://images.unsplash.com/photo-1505069446780-4ef442b5207f?q=80&w=1200",
      text: "Metabolist ideas still resonate in Tokyo\u2019s layered architectural landscape."
    },
    {
      type: "full-image",
      image: "https://images.unsplash.com/photo-1526481280691-3c469e1d1b8f?q=80&w=1200",
      caption: "Vertical density defining Tokyo's skyline."
    },
    {
      type: "two-images",
      images: [
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200",
        "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1200"
      ],
      caption: "Contrasts between traditional and futuristic structures."
    },
    {
      type: "video",
      url: "https://www.w3schools.com/html/mov_bbb.mp4",
      caption: "Spatial movement and light interaction."
    },
    {
      type: "quote",
      text: "In Tokyo, architecture evolves as fast as the city itself."
    }
  ]
};
var tokyoStructure_default = tokyoStructure;

// src/ts/architectProjects.ts
var architectProjects = {
  "milano-geometry": milanoGeometry_default,
  "berlin-linear": berlinLinear_default,
  "paris-radial": parisRadial_default,
  "tokyo-structure": tokyoStructure_default
};

// src/ts/bibliothequeEditions.ts
var editions = [
  {
    title: "Aegean\xE9sque",
    slug: "aegeanesque",
    cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800",
    pdf: "/pdf/aegeanesque.pdf",
    region: "Europe",
    year: 2023
  },
  {
    title: "Anatolian\xE9sque",
    slug: "anatolianesque",
    cover: "https://images.unsplash.com/photo-1544989164-31dc3c645987?q=80&w=800",
    pdf: "/pdf/anatolianesque.pdf",
    region: "Asia",
    year: 2024
  },
  {
    title: "Arab\xE9sque",
    slug: "arabesque",
    cover: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=800",
    pdf: "/pdf/arabesque.pdf",
    region: "Middle East",
    year: 2024
  },
  {
    title: "Balkan\xE9sque",
    slug: "balkanesque",
    cover: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=800",
    pdf: "/pdf/balkanesque.pdf",
    region: "Europe",
    year: 2013
  },
  {
    title: "Chin\xE9sque",
    slug: "chinesque",
    cover: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=800",
    pdf: "/pdf/chinesque.pdf",
    region: "Asia",
    year: 2020
  },
  {
    title: "Fran\xE7\xE9sque",
    slug: "francesque",
    cover: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800",
    pdf: "/pdf/francesque.pdf",
    region: "Europe",
    year: 2026
  },
  {
    title: "Itali\xE9sque",
    slug: "italiesque",
    cover: "https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=800",
    pdf: "/pdf/italiesque.pdf",
    region: "Europe",
    year: 2023
  },
  {
    title: "Japan\xE9sque",
    slug: "japanesque",
    cover: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=800",
    pdf: "https://cdn.esque.com/editions/japanesque.pdf",
    region: "Asia",
    year: 2024
  },
  {
    title: "Malt\xE9sque",
    slug: "maltesque",
    cover: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=800",
    pdf: "https://cdn.esque.com/editions/maltesque.pdf",
    region: "Europe",
    year: 2022
  },
  {
    title: "North American\xE9sque",
    slug: "northamericanesque",
    cover: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800",
    pdf: "/pdf/northamericanesque.pdf",
    region: "Americas",
    year: 2024
  },
  {
    title: "South American\xE9sque",
    slug: "southamericanesque",
    cover: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=800",
    pdf: "/pdf/southamericanesque.pdf",
    region: "Americas",
    year: 2004
  },
  {
    title: "Scandinavi\xE9sque",
    slug: "scandinavesque",
    cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800",
    pdf: "/pdf/scandinavesque.pdf",
    region: "Europe",
    year: 2010
  },
  {
    title: "Spani\xE9sque",
    slug: "spaniesque",
    cover: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=800",
    pdf: "/pdf/spaniesque.pdf",
    region: "Europe",
    year: 2014
  },
  {
    title: "Taiwan\xE9sque",
    slug: "taiwanesque",
    cover: "https://images.unsplash.com/photo-1519885277449-12eee5564d1a?q=80&w=800",
    pdf: "/pdf/taiwanesque.pdf",
    region: "Asia",
    year: 2023
  }
];

// src/ts/photogenesqueCountries.ts
var photogenesqueCountries = [
  {
    name: "Italy",
    slug: "italy",
    region: "Europe",
    cover: "https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=800"
  },
  {
    name: "Japan",
    slug: "japan",
    region: "Asia",
    cover: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=800"
  },
  {
    name: "Sweden",
    slug: "sweden",
    region: "Europe",
    cover: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800"
  },
  {
    name: "Turkey",
    slug: "turkey",
    region: "Asia",
    cover: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=800"
  },
  {
    name: "Taiwan",
    slug: "taiwan",
    region: "Asia",
    cover: "https://images.unsplash.com/photo-1519885277449-12eee5564d1a?q=80&w=800"
  },
  {
    name: "Denmark",
    slug: "denmark",
    region: "Europe",
    cover: "https://images.unsplash.com/photo-1507578207840-8f5c1c8b3c3c?q=80&w=800"
  },
  {
    name: "Malta",
    slug: "malta",
    region: "Europe",
    cover: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=800"
  },
  {
    name: "China",
    slug: "china",
    region: "Asia",
    cover: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=800"
  },
  {
    name: "Norway",
    slug: "norway",
    region: "Europe",
    cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800"
  }
];

// src/shared/search/buildSearchIndex.ts
function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function buildSearchIndex() {
  const items = [];
  Object.entries(architectProjects).forEach(([slug, p]) => {
    items.push({
      type: "project",
      title: p.title,
      url: `/architect/${slug}`,
      content: normalize(
        `${p.title} ${p.city} ${p.location} ${p.intro}`
      )
    });
  });
  editions.forEach((e) => {
    items.push({
      type: "edition",
      title: e.title,
      url: `/bibliotheque/${e.slug}`,
      content: normalize(
        `${e.title} ${e.region} ${e.year}`
      )
    });
  });
  photogenesqueCountries.forEach((c) => {
    items.push({
      type: "country",
      title: c.name,
      url: `/photogenesque/${c.slug}`,
      content: normalize(
        `${c.name} ${c.region}`
      )
    });
  });
  return items;
}

// src/shared/search/searchContent.ts
var INDEX = buildSearchIndex();
function normalize2(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function tokenize(text) {
  return normalize2(text).split(/\s+/).filter(Boolean);
}
function fuzzyIncludes(text, word) {
  if (text.includes(word)) return true;
  for (let i = 0; i < word.length; i++) {
    const variant = word.slice(0, i) + word.slice(i + 1);
    if (text.includes(variant)) return true;
  }
  return false;
}
var semanticMap = {
  mediterranean: ["italy", "greece", "spain"],
  scandinavian: ["sweden", "denmark", "norway"],
  asian: ["japan", "china", "taiwan"],
  arabic: ["arabesque", "middle east"],
  modernism: ["berlin", "tokyo", "paris"]
};
function scoreItem(item, words) {
  let score = 0;
  for (const w of words) {
    if (item.title.toLowerCase().includes(w)) {
      score += 6;
    }
    if (item.content.includes(w)) {
      score += 3;
    }
    if (fuzzyIncludes(item.content, w)) {
      score += 2;
    }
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
function searchContent(query) {
  const words = tokenize(query);
  const results = INDEX.map((item) => ({
    ...item,
    score: scoreItem(item, words)
  })).filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 5);
  return results;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  searchContent
});
