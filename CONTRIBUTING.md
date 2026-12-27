# Contribute to Arch History Atlas

**Help build an open, bilingual educational encyclopedia of architecture for architecture students.**

Anyone can suggest a correction, a missing monument, a source, a translation or a better 3D model. You do not need to be a programmer to report an issue.

- [Open an issue](https://github.com/makvanser/arch-history/issues/new) with the object name or ID and supporting evidence.
- [3D model recipe guide — technical instructions and examples](docs/model-recipes.md)
- [Object authoring guide (RU)](docs/authoring.md) and [JSON template](docs/object-template.json)
- [Chronology](docs/chronology.md) · [inspection UI](docs/inspection.md) · [model pipeline notes](docs/models.md)

## 1. Work on a local copy

Install Git and Node.js 22 or newer. Fork this repository and clone your fork, or clone the original to study it:

```sh
git clone https://github.com/makvanser/arch-history.git
cd arch-history
npm test
```

The test compiles the object corpus, checks every recipe and packed mesh, and builds the preview at `exports/site/index.html`. No npm packages or Bob are needed for the normal build with checked-in meshes. Open the file in a browser (or serve the exports/site directory using Python's HTTP server), try `?lang=en` and `?lang=ru`, and select the object.

The root HTML, JavaScript and CSS are the deployed static site. The `src/` tree and `assets/models/` are the editable authoring snapshot: they can include newer model and card refinements awaiting a reviewed release. In this publication the live atlas's model/data files were intentionally preserved. Build a preview from `src/` and submit changes to the source files rather than editing generated bundles; release updates are reviewed separately.

## 2. Choose one focused change

- **Existing object:** use the permanent `id` and edit `src/objects/<id>.json`. If the 3D representation needs a correction, use its matching recipe and mesh.
- **New object:** first search the existing cards by name and Wikidata ID. Copy the JSON template and create a unique stable ID. Set the date for the modeled construction phase (not the age of a style); place the example in the relevant culture and chapter. Provide both RU and EN text, links to reliable sources, and a properly licensed reference image where available.
- **Model:** read [the model recipe guide](docs/model-recipes.md) before changing geometry. Model the actual named object, not a generic representative; explain whether you are showing a fragment, a ruin, an established reconstruction or a hypothetical reconstruction.
- **Historical text:** distinguish fact and interpretation, provide evidence, separate construction and alteration dates, explain structural or spatial innovations for students. Never make up dates, dimensions, attributions, or sources.

## 3. Test and submit

```sh
npm test
npm install
npx playwright install chromium
npm run qa:ui
npm run qa:models
```

The optional browser checks use Playwright Chromium; install it with the command above. To use a separately installed Microsoft Edge, set ATLAS_BROWSER_CHANNEL=msedge. Use a narrow change; test both languages and desktop/mobile. Review the model from front, side, top and an oblique angle against a plan, elevation or reliable images. Add screenshots or source links to the pull request, note all simplifications and unanswered questions, and state which tests ran. The geometry files are schematic, not survey-grade.

Create a branch and open a pull request against `main` on GitHub. Include the object ID, proposed improvement, before/after evidence, and licensing/source details. Do not submit unrelated generated artifacts, binary tools, private project notes, credentials, or screenshots containing personal information. Maintainers review historical accuracy and visual consistency before merging.

## Licensing your contribution

Original code: [AGPL-3.0-only](LICENSE). Original educational content and model data: [CC BY-SA 4.0](LICENSE-CONTENT.md). Only submit material you have the right to contribute under the relevant license; respect the original terms for third-party photos, plans, artwork and building rights. Update [third-party notices](THIRD_PARTY_NOTICES.md) for imported media. Do not upload copyrighted books, protected drawings or photographs without permission. By submitting a contribution, you agree that your own contribution can be distributed under the appropriate project license.

---

## Как участвовать

Цель проекта — открытая двуязычная учебная энциклопедия для студентов-архитекторов. Можно предложить новую карточку, исправить описание, уточнить исторический источник или 3D-модель, помочь с переводом.

1. [Откройте задачу](https://github.com/makvanser/arch-history/issues/new) с названием или ID объекта и доказательствами либо сделайте fork и отдельную ветку.
2. Установите Node.js 22+. Выполните `npm test`. Предварительная сборка появится в `exports/site/`; для неё без изменения 3D не требуется Bob.
3. Карточка: `src/objects/<id>.json`. Сохраните ID, RU/EN, источник, датировку фазы, сведения о фото и правах. Используйте [шаблон](docs/object-template.json) и [правила авторинга](docs/authoring.md).
4. 3D: [подробные требования к рецептам Bob](docs/model-recipes.md). Не копируйте похожий типовой храм вместо конкретного памятника; проверяйте план, фасады, разрезы, состояние и число элементов.
5. В PR укажите ID, источник, что изменили, приложите до/после и результаты проверок. Не загружайте коммерческие или защищённые модели и чертежи без разрешения.
6. Редактируйте исходники, а не сгенерированные файлы сайта. Публикация на сайте проходит отдельную проверку.

Код открыт по AGPL-3.0; оригинальный учебный контент по CC BY-SA 4.0. Авторы сторонних материалов и их лицензии сохраняются.
