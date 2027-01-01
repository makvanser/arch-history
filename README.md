# Arch History Atlas

**[Open the interactive atlas](https://makvanser.github.io/arch-history/?lang=en#atlas) · [Explore in Russian](https://makvanser.github.io/arch-history/?lang=ru#atlas) · [Russian README](README.ru.md)**

An interactive 3D atlas of world architecture, designed primarily for architecture students, architects and anyone interested in the history of the built environment.

Explore a hologram-like map of architectural history. Travel along the timeline, zoom into a culture or period, and open a building to examine its model and read about its history, composition, construction and architectural significance.

**657 topics · 19 chapters · 1,209 connections · 643 separately loaded 3D model files**

- Compare two buildings side by side with independent or linked cameras, bilingual study data and sources. [Try Amiens and Salisbury](https://makvanser.github.io/arch-history/?lang=en#compare/amiens-cathedral/salisbury-cathedral).

[![The English atlas showing the full chronological 3D graph](.github/atlas-en-20261231.png)](https://makvanser.github.io/arch-history/?lang=en#atlas)

## What you can study

The atlas follows architectural history from early settlements to contemporary architecture. Its 19 chapters cover prehistoric architecture, the ancient Mediterranean and West Asia, Byzantium, medieval Europe and Rus’, the Islamic world, South and East Asia, Africa, the pre-Columbian Americas, the Renaissance, the early modern period, the long nineteenth century, the avant-garde, modernism and later movements.

- Explore buildings and architectural concepts together, rather than as an isolated list of monuments.
- Compare spatial composition, types of buildings, structural systems, materials and construction techniques across periods and cultures.
- Read bilingual object records with dates, locations, architectural context, photographs and source links.
- Follow links between objects to study architectural development, cultural contacts and comparative examples.

The collection is still growing. It is a study companion, not a complete catalogue or a substitute for measured drawings and historical sources.

## Explore the atlas

| Chapter | A few places to start |
| --- | --- |
| [Prehistory](https://makvanser.github.io/arch-history/?lang=en#origins) | [Jericho](https://makvanser.github.io/arch-history/?lang=en#jericho-tower) and [Çatalhöyük](https://makvanser.github.io/arch-history/?lang=en#catalhoyuk): early settlements and building traditions |
| [Ancient Egypt](https://makvanser.github.io/arch-history/?lang=en#chapter:egypt) | [Bent Pyramid](https://makvanser.github.io/arch-history/?lang=en#bent-pyramid) and [Red Pyramid](https://makvanser.github.io/arch-history/?lang=en#red-pyramid): changes in pyramid geometry |
| [Ancient Greece](https://makvanser.github.io/arch-history/?lang=en#chapter:greece) | [Parthenon](https://makvanser.github.io/arch-history/?lang=en#greece) and [Erechtheion](https://makvanser.github.io/arch-history/?lang=en#ionic): temple composition and architectural orders |
| [Ancient Rome](https://makvanser.github.io/arch-history/?lang=en#rome) | [Roman concrete](https://makvanser.github.io/arch-history/?lang=en#concrete), [Pantheon](https://makvanser.github.io/arch-history/?lang=en#pantheon) and [Vitruvius](https://makvanser.github.io/arch-history/?lang=en#vitruvius): structure, space and architectural theory |
| [Middle Ages](https://makvanser.github.io/arch-history/?lang=en#chapter:gothic) | [Saint Sophia Cathedral, Kyiv](https://makvanser.github.io/arch-history/?lang=en#kyiv-sophia): medieval Rus’ and Byzantine architectural traditions |
| [South and East Asia](https://makvanser.github.io/arch-history/?lang=en#chapter:asia) | [Prambanan](https://makvanser.github.io/arch-history/?lang=en#prambanan-loro-jonggrang): temple ensemble and spatial hierarchy |
| [Renaissance](https://makvanser.github.io/arch-history/?lang=en#chapter:renaissance) | [Tempietto](https://makvanser.github.io/arch-history/?lang=en#tempietto): centralized plan and classical geometry |
| [Long 19th century](https://makvanser.github.io/arch-history/?lang=en#chapter:industrial) | [Labrouste reading room](https://makvanser.github.io/arch-history/?lang=en#labrouste-reading-room): iron structure and the library interior |
| [Avant-garde and modernism](https://makvanser.github.io/arch-history/?lang=en#chapter:modernism) | [Paimio Sanatorium](https://makvanser.github.io/arch-history/?lang=en#paimio-sanatorium): function, human needs and modern design |
| [Postwar architecture](https://makvanser.github.io/arch-history/?lang=en#chapter:postwar) | [Modular housing](https://makvanser.github.io/arch-history/?lang=en#modular): prefabrication and experiments in housing |

[![The Pantheon model alongside its English architectural record](.github/pantheon-en-20261231.png)](https://makvanser.github.io/arch-history/?lang=en#pantheon)

## How to use the atlas

Time runs along the horizontal axis in the initial view. Cultures are arranged in three-dimensional clusters, so traditions that coexist in time can be viewed separately without changing their chronological positions. The scale varies between historical intervals.

Select a culture, a model or a glowing point on the map, or find an object in the catalogue. Its model and information panel open together. The model can be rotated and zoomed while the article scrolls independently. Switch between English and Russian using the language control.

| Action | Desktop | Touchscreen |
| --- | --- | --- |
| Orbit | Left mouse drag | Drag with one finger |
| Pan | Shift + left mouse drag or middle mouse drag | Drag with two fingers together |
| Zoom | Mouse wheel or + / − controls | Pinch or + / − controls |
| Navigate time | Bottom timeline | Bottom timeline |
| Search | `/` or Search | Search |
| Close a card | `Esc` or close button | Close button |
| Reset the view | `0` with map focused or reset button | Reset button |

The 3D models are educational schematics, not survey-grade reconstructions. Proportions are approximate; uncertain or lost portions may admit different interpretations. The licenses do not grant underlying architectural or site reproduction rights; see [per-object notices](CONTENT-LICENSES.json) and [third-party credits](THIRD_PARTY_NOTICES.md).

## Run locally

The repository includes a ready-to-run static website. To explore it offline, [download the ZIP](https://github.com/makvanser/arch-history/archive/refs/heads/main.zip), extract the entire folder and open `index.html` in a modern browser. Keep the assets, payload directory and scripts together. No Node.js, Bob or package installation is required for this published build. WebGL enables full 3D rendering; an internet connection is needed for external links.

Alternatively, clone the public repository:

```sh
git clone https://github.com/makvanser/arch-history.git
cd arch-history
```

If your browser restricts local files, start a local server from the directory containing `index.html` (Python 3 is required for this option):

| Platform | Command |
| --- | --- |
| Windows / PowerShell | `py -3 -m http.server 8000 --bind 127.0.0.1` |
| macOS / Linux | `python3 -m http.server 8000 --bind 127.0.0.1` |

[Open the local English atlas](http://127.0.0.1:8000/?lang=en#atlas). Keep the terminal open and press `Ctrl+C` to stop the server. If port 8000 is in use, choose another port and update the URL.

## Source code and authoring

- [Editable source and object cards](src/) — one JSON document per object, modular JavaScript and the build pipeline.
- [Bob model recipes](src/bob/) and [packed mesh data](assets/models/) — 643 separate geometry payloads loaded on demand (169 packed meshes and 474 analytical meshes); 14 further topics do not use a separate geometry payload.
- [Model recipe specification](docs/model-recipes.md) and [object authoring guide](docs/authoring.md).

With Node.js 22 or newer, run:

```sh
npm test
```

This validates the corpus and the checked-in mesh archive, checks mesh structure and builds a local preview in `exports/site/`. The editable sources and the root static website correspond to the released build. Revisions remain subject to visual and historical review. The normal build uses checked-in meshes and does not need Bob. To generate new meshes, follow the model recipe specification and use [Bob 1.3.2](https://github.com/Bndrwe/bob/releases/tag/v1.3.2).

## Contribute

**[Read the contribution guidelines](CONTRIBUTING.md) · [Start a contribution or licensing inquiry](https://github.com/makvanser/arch-history/issues/new?template=atlas-submission.yml)**

The software is open source; the atlas is owner-maintained and educational content has mixed licenses. Use the public form only for a nonconfidential inquiry, then submit finished JSON cards, plain TXT recipes, PNG/JPEG previews and source/license information through a private channel agreed with the owner. Please do not open a pull request or request repository write access. Submissions are never automatically imported or executed; the owner reviews and approves the final changes before publication.

[Read the model recipe guide](docs/model-recipes.md) · [Maintainer's review checklist](docs/submission-review.md)

## License and authorship

**ArchHistory Atlas — project creator: Ivan Makogon.** See [authors and credits](AUTHORS.md).

| Material | License |
| --- | --- |
| Original software code | [GNU AGPL-3.0-only](LICENSE) |
| Previously released original educational material | [CC BY-SA 4.0](LICENSE-CONTENT.md), existing grants remain valid |
| Newly released eligible original texts and schematic 3D geometry | [CC BY-NC-SA 4.0](LICENSE-CONTENT.md), as identified in the [component register](CONTENT-LICENSES.json) |
| Individually credited diagrams, third-party photographs, fonts and other materials | [Actual individual terms and credits](THIRD_PARTY_NOTICES.md) |

The project's original software code remains AGPL-3.0-only. Original educational material identified as already released in commit [0c8a161e26b02579c3d36ead39f9843d4bdc5417](https://github.com/makvanser/arch-history/commit/0c8a161e26b02579c3d36ead39f9843d4bdc5417) remains available under CC BY-SA 4.0; prior grants remain valid. Only newly released, separately identified original educational material for which the project's rights holders hold applicable copyright or similar rights is offered under CC BY-NC-SA 4.0. For commercial uses of that protected new material not otherwise permitted by law, request a separate written commercial license from the relevant rights holder(s). Third-party works and public-domain elements retain their original terms/status; no license of historical facts, underlying buildings, or rights not held is asserted.

For a separate written paid permission for eligible new protected material, see [commercial licensing](COMMERCIAL-LICENSING.md). Donations are voluntary and are not a license.

[Support the project](https://makvanser.github.io/arch-history/support.html?lang=en)
