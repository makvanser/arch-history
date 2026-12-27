# 3D model recipes / Рецепты 3D-моделей

[← Contribution guide](../CONTRIBUTING.md)

Arch History uses **Bob 1.3.2** for 156 individually authored schematic models and JavaScript procedural geometry for 28 existing topics. Each model is educational and must correspond to the named monument or clearly identified part of it. Bob is a tool, not an image generator: a recipe builds deterministic 3D geometry from primitives and parameters.

## Recipe anatomy

| File | Purpose |
| --- | --- |
| [src/bob/ids.json](../src/bob/ids.json) | Ordered stable IDs; the array index selects the recipe case |
| [ancient.cjs](../src/bob/ancient.cjs) | IDs at indices 0–54 |
| [middle.cjs](../src/bob/middle.cjs) | IDs at indices 55–106 |
| [modern.cjs](../src/bob/modern.cjs) | IDs at indices 107 onward, including future appended IDs |
| [generate.cjs](../src/bob/generate.cjs) | Compiles recipe primitives to Bob Pipe, exports STL and packs the mesh |
| [src/objects/](../src/objects/) | One object/card per JSON; `geometry: "bob:<id>"` selects its mesh |
| [assets/models/](../assets/models/) | Packed mesh data consumed by the normal site build |

The recipe functions receive named helpers from the generator. The existing files alias them (for example `box:B`, `cyl:C`, `cone:K`, `arch:A`); inspect the specific recipe's signature before adding helpers.

- `box(x,y,z,w,d,h,rz=0)`: box centered in plan, with bottom elevation z.
- `cyl(x,y,z,r,h,n=12)`, `cone(x,y,z,r,t,h,n=12)`: cylinder or truncated cone; r/t are bottom/top radii, n segments.
- `beam(x,y,z,u,v,w,r,n=6)`: tube between two endpoints.
- `ball(x,y,z,a,b,c,n=10)`: ellipsoid radii a,b,c.
- `ring(x,y,z,r,t,h,n=16)`: annular pipe; see compiler for r/t.
- `poly(points,z,h,vertical=false)`: extruded polygon.
- `roof`, `crossRoof`, `arch(x,y,z,w,d,h,t)`: roof and arch helpers. See exact signatures in the generator.

**Coordinate convention:** world Z is up when authoring; ground is z=0; principal front faces negative Y. WebGL conversion changes Y to up. Maintain relative proportions; the packing step normalizes overall size, so a scaled mesh does not prove real-world dimensions. Prefer a documented reference dimension and derive other sizes from a measured plan when available.

Example: the existing `malta` recipe is index 0 in `ancient.cjs`. The call `B(0,-5,3.65,3.45,1,.64)` makes one lintel-like block, centered at x=0/y=-5, bottom at z=3.65, width 3.45, depth 1, height 0.64. This demonstrates recipe syntax, not certified dimensions. The object-specific plan is what determines the remaining volumes.

## Workflow: revise or add a building

1. Identify the permanent object ID, exact building/part, dates and state. Start from an official site, measured drawings when available, and multiple licensed/reference photographs. In a PR include links, even when photographs are not redistributed.
2. Analyze massing and axes, plan proportions, levels, structure and openings. Identify 3–5 traits that make this building distinct (e.g. number of bays, vault type, roof, asymmetry, procession). Distinguish reconstruction from surviving fabric.
3. Keep the recipe in small parametric blocks. Name reusable parameters, use loops only for verified repetition, and preserve the silhouette, hierarchy and structural logic. Do not hide important geometry in decoration. A unique object should not simply reuse a generic recipe. Separate phases or explicitly state what is not shown. Avoid protected imported meshes and textures.
4. Find the existing ID in `ids.json` and its index in the correct file. For a new model, append a unique ID to the array (do not reorder existing IDs), add a matching case to modern.cjs, and create/update the corresponding JSON card. Use a new case even if the building shares a typology with another.
5. Generate **only the target** ID. Install the official [Bob v1.3.2 release](https://github.com/Bndrwe/bob/releases/tag/v1.3.2) for your OS and verify its published checksum. The tool is not distributed here. Set the full path to the executable:

PowerShell:

```powershell
$env:BOB_BIN = 'C:\path\to\bob.exe'
node src/bob/generate.cjs malta
npm test
```

macOS/Linux shell:

```sh
export BOB_BIN=/path/to/bob
node src/bob/generate.cjs malta
npm test
```

Replace `malta` with the chosen ID. The default Windows path is `qa/bob/bob-windows-x86_64.exe`. With no argument the generator rebuilds every recipe; do not do this for a one-object change. Generated `.pipe` and `.stl` files in `qa/bob/work` are intermediate files and are not committed. Commit the edited recipe, updated `.mesh`, JSON card if needed and relevant licensed references. Keep stable geometry IDs.

6. Open `exports/site/index.html?lang=en#<id>` and `?lang=ru#<id>`. Rotate the model in 3D. Compare front, side, top and oblique views against sources. Check the card's date, phase, caption, reference image and both language versions. Verify that nothing contradicts the model.

## Quality gate

| Check | Acceptance |
| --- | --- |
| Identification | Model depicts the declared building or explicitly named fragment, not another famous building |
| Composition | Main plan, volumes, silhouette, spatial hierarchy and structural system are recognizable |
| Distinctive features | Number and distribution of major supports, bays, tiers and openings are sourced or marked approximate |
| State & phase | Ruin, current appearance and hypothetical reconstruction are explicitly distinguished |
| Geometry | Valid packed mesh; no degenerate or implausible large parts, appropriate detail for real-time display |
| Historical evidence | Direct source links with dates/phase; uncertain elements and simplifications are stated |
| Accessibility & UI | Both RU/EN cards; preview on desktop/mobile, rotate without breaking the interface |
| Rights | Original contribution, no pirated meshes or protected drawings; third-party licenses preserved |

Run `npm test` for all recipe compilation, mesh structure and corpus checks. With Playwright Chromium installed (`npm install` followed by `npx playwright install chromium`), use `npm run qa:models` and `npm run qa:ui`. No automated test proves historical accuracy. Include reference views and before/after screenshots in the PR; note what you could not verify.

The mesh format uses two little-endian uint16 counts (vertices, faces), then three uint16 coordinates per vertex and three uint16 indices per face (the high bit marks edge visibility). Do not edit the binary manually. Bob is responsible for polygonal surface generation; the atlas renderer converts the mesh to WebGL. Read [original pipeline notes](models.md).

---

## Правила для русскоязычных участников

1. Найдите ID здания в `src/objects` и `src/bob/ids.json`. Определите, что именно моделируется: весь ансамбль, отдельный объём, фрагмент, современная руина или реконструкция. Для датировки используйте фазу показанной постройки.
2. Найдите план, разрез, фасады и несколько фотографий; источники приведите в PR. Выделите отличительные конструктивные признаки, а не только абстрактный силуэт. Не заявляйте обмерную точность без обмеров.
3. Для геометрии используйте Bob 1.3.2. Рецепты находятся в трёх файлах по индексам ID: 0–54 ancient.cjs, 55–106 middle.cjs, 107+ modern.cjs. Новые ID добавляются в конец, существующие не переставляются. Основной фасад направлен к −Y, ось Z вверх. Параметры и сигнатуры приведены выше.
4. Установите BOB_BIN, выполните `node src/bob/generate.cjs <id>`, затем `npm test`. Для одной правки не пересобирайте все модели. Сохраняйте исходный рецепт, одноимённый .mesh и карточку, не промежуточные .stl/.pipe.
5. Сравните фронтальный, боковой, верхний и перспективный ракурсы с референсами; проверьте масштаб, число опор, пролёты, ярусы, силуэт и соответствие карточке на обоих языках. Неподтверждённые детали обозначайте явно.
6. Отправьте pull request с ID, ссылками на источники, скриншотами до/после и результатами проверок. Оригинальные работы распространяются на открытых лицензиях Atlas; сохраняйте права сторонних материалов.
