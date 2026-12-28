# Arch History Atlas

**[Explore the atlas in English](https://makvanser.github.io/arch-history/?lang=en#atlas) · [Russian version](https://makvanser.github.io/arch-history/?lang=ru#atlas) · [README in Russian](README.ru.md)**

An open, bilingual interactive 3D encyclopedia for architecture students. Explore the history of architecture from the Neolithic to the present, compare buildings across cultures, and understand how architectural composition, structures and construction techniques evolved.

**216 architectural topics and schematic 3D models · 19 chapters · 334 documented or comparative connections.**

[![English interface of Arch History Atlas, showing the Ancient Rome chapter and linked architectural models](.github/rome-en.png)](https://makvanser.github.io/arch-history/?lang=en#rome)

## Explore three starting points

- **[Ancient Egypt](https://makvanser.github.io/arch-history/?lang=en#chapter:egypt):** compare the [Bent Pyramid](https://makvanser.github.io/arch-history/?lang=en#bent-pyramid) and [Red Pyramid](https://makvanser.github.io/arch-history/?lang=en#red-pyramid) to see how their slopes differ.
- **[Ancient Greece](https://makvanser.github.io/arch-history/?lang=en#chapter:greece):** examine the [Parthenon](https://makvanser.github.io/arch-history/?lang=en#greece) and [Erechtheion](https://makvanser.github.io/arch-history/?lang=en#ionic), including their different configurations.
- **[Ancient Rome](https://makvanser.github.io/arch-history/?lang=en#rome):** start with [Roman concrete](https://makvanser.github.io/arch-history/?lang=en#concrete), continue to the [Pantheon](https://makvanser.github.io/arch-history/?lang=en#pantheon) and discover [Vitruvius's ten books](https://makvanser.github.io/arch-history/?lang=en#vitruvius).

## How to use the atlas

Time runs from left to right in the initial view. Chapters can overlap chronologically, and the visual scale changes between historical intervals. Select a culture, model or glowing point to inspect its card, with dates, photographs, structural notes and sources. Connections distinguish comparison from historical continuity where indicated.

| Action | Control |
| --- | --- |
| Orbit | Left mouse drag |
| Pan | Shift + left mouse drag |
| Zoom | Mouse wheel or pinch |
| Navigate time | Bottom timeline |
| Search | `/` |
| Close a card | `Esc` |

The 3D models are educational schematics, not survey-grade reconstructions. Proportions are approximate; uncertain or lost portions may admit different interpretations.

## Run locally

The repository includes a ready-to-run static website. To explore it offline, [download the ZIP](https://github.com/makvanser/arch-history/archive/refs/heads/main.zip), extract the entire folder and open `index.html` in a modern browser. Keep the assets and scripts together. No Node.js, Bob or package installation is required for this published build. WebGL enables full 3D rendering; an internet connection is needed for external links.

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
- [Bob model recipes](src/bob/) and [packed mesh data](assets/models/) — 169 packed schematic meshes, 32 inline analytical meshes, and 15 procedural topics.
- [Model recipe specification](docs/model-recipes.md) and [object authoring guide](docs/authoring.md).

With Node.js 22 or newer, run:

```sh
npm test
```

This validates the corpus, validates the checked-in mesh archive, checks mesh structure and builds a local preview in `exports/site/`. The editable sources and the root static website correspond to the released build. Revisions remain subject to visual and historical review. The normal build uses checked-in meshes and does not need Bob. To generate new meshes, follow the model recipe specification and use [Bob 1.3.2](https://github.com/Bndrwe/bob/releases/tag/v1.3.2).

## Contribute

**[Read the contribution guidelines](CONTRIBUTING.md) · [Submit finished materials for review](https://github.com/makvanser/arch-history/issues/new?template=atlas-submission.yml)**

The atlas is open source and owner-maintained. Propose an object, correction, translation or model through the public submission form; attach the completed JSON card, plain TXT recipe, PNG/JPEG previews and source/license information as appropriate. Please do not open a pull request or request repository write access. Submissions are never automatically imported or executed; the owner reviews and approves the final changes before publication.

[Read the model recipe guide](docs/model-recipes.md) · [Maintainer's review checklist](docs/submission-review.md)

## License and authorship

**© 2026 Ivan Makogon — Creator of Arch History Atlas.**

| Material | License |
| --- | --- |
| Original software code | [GNU AGPL-3.0-only](LICENSE) |
| Original educational texts, illustrations and schematic model data | [CC BY-SA 4.0](LICENSE-CONTENT.md) |
| Third-party photographs, fonts and other materials | [Their respective licenses and credits](THIRD_PARTY_NOTICES.md) |

The licenses apply only to rights the project's rights holders own; they do not relicense external materials or rights in depicted architecture. Commercial use is permitted under the applicable license terms. Preserve credits, license information and applicable source/share-alike requirements.

[Support the project](https://makvanser.github.io/arch-history/support.html?lang=en)
