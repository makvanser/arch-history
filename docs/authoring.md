# Object authoring guide

Use the [filled object template](object-template.json) and the [Constantine example](../src/objects/constantine.json). Submit the finished JSON through the [contribution form](https://github.com/makvanser/arch-history/issues/new?template=atlas-submission.yml). The official repository is owner-maintained; do not request write access or submit pull requests.

## Identity and chronology

| Field | Rule |
| --- | --- |
| version | Number 1. |
| id | Permanent unique lowercase Latin letters/digits, separated by single hyphens. Filename equals ID. Reserved: atlas, origins, rome, constructor, prototype. |
| year | Integer anchor year for the modeled construction phase; BCE is negative, no year zero. Explain approximate or disputed dates. |
| date | Optional precise/approximate display date with ru, en and source URL. If absent, the translation period is used. |
| era | Numeric chapter identifier from [chapters.json](../src/chapters.json); each row: ID, slug, RU title, EN title, cultures. ID is not a timeline sort order. |
| culture | Key from [groups.json](../src/groups.json). New groups need RU and EN labels and owner review. |
| shortName | Optional short graph labels in RU, EN order. |

## Text and evidence

Supply separate ru and en objects with name, example, place, period, region, description and innovation. Keep facts and interpretation distinct. Provide the principal source URL in source and additional source(s) in secondary, if appropriate. Optional history, structure and legacy explain composition and preservation. Distinguish construction and reconstruction dates.

- wikipedia is ordered EN, RU, optionally followed by a Wikidata ID. Use article titles without domains and verify links.
- links entries contain a valid existing id and a note pair in RU, EN order. Optional source URL and type: compare, contact or continuity. Similar form alone does not demonstrate influence. Avoid duplicate links or links to the object itself. An empty array is acceptable.
- Expanded study: original name, sources (URL list), RU/EN pairs for architect, date, era, style, type, intro, history, composition, materials, features, impact and fact; key contains two arrays of five to seven takeaways. The builder checks the combined six sections from intro to impact for 290–510 words in each language.

## Illustrations and geometry

A photo may be null or omitted. Otherwise provide file in assets/photos/ (webp, jpg or jpeg), author, license, original URL, and licenseUrl where available. A detail photo additionally requires caption in RU/EN order. Optional plates use paths in assets/plates/ (PNG, WebP or JPEG) with proper credits. Do not attach protected drawings, executable files, active SVG or archives.

Use geometry = null if no model exists. For Bob, use geometry = "bob:<id>" and a matching [recipe](model-recipes.md). Builtins are listed in [corpus.mjs](../src/corpus.mjs); other supported data-only geometries use vertices [x,y,z] and face/edge indices (zero-based, no duplicate indices within a triangle or edge). Submit JSON and the proposed recipe as TXT, not compiled binaries. The owner builds the packed mesh locally from reviewed source.

## Validation

Work in your own clone: npm test validates the corpus, recipe compilation, meshes and builds a preview in exports/site. Open the object at index.html?lang=en#<id> and in RU; inspect dates, sources, links, graph position and rendering. Include the exact change, verified source URLs and visual evidence with the submission. The owner independently reviews and validates materials before publication.
