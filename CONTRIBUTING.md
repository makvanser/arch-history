# Contribute to Arch History Atlas

**An open, curated educational encyclopedia of architecture for architecture students.**

Architects, historians, students and developers are welcome to suggest corrections, monuments, sources, translations and improved 3D models. The software is open source and the educational content has mixed licenses (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)), but the official repository is maintained exclusively by its owner, Ivan Makogon. Contributors do not receive write access; submissions are reviewed before the owner decides whether to include them.

## Submit your work for review

1. [Open a contribution submission](https://github.com/makvanser/arch-history/issues/new?template=atlas-submission.yml). Use one submission per object or focused correction. The public issue is for a nonconfidential description and a request to arrange a private submission channel; do not upload files there.
2. Identify the existing object ID, or propose a new unique ID. Include a description of the building, construction phase, architectural significance and evidence. Provide links to reliable plans, sections, elevations and photographs.
3. Send the finished object document privately through the channel agreed with the owner as a plain UTF-8 JSON file using the [object template](docs/object-template.json) and [authoring guide](docs/authoring.md). Supply both English and Russian fields if possible; English-only proposals may be reviewed for translation.
4. For a 3D model, send the ready recipe privately as a plain UTF-8 TXT file . Follow the [3D model recipe guide](docs/model-recipes.md); include the object ID, Bob version, recipe case, modeling assumptions and annotated PNG/JPEG previews from front, side, top and oblique views. The owner regenerates the final mesh from approved recipe source.
5. State the sources and licenses of contributed material and whether the model depicts the current building, ruins, a documented reconstruction or a hypothetical reconstruction.

**Do not create pull requests, request collaborator access or try to commit to the official repository.** You may clone and fork the open-source project for your own work, but use the public issue form only for the inquiry and arrange private delivery of completed materials. Submitting an issue does not modify or publish any atlas files. Do not attach files, passwords, personal documents, private notes or confidential drawings to a public issue.

### Accepted submission formats

- Description or correction: UTF-8 TXT or a text field in the form.
- Object data: UTF-8 JSON; one object per file.
- Model recipe/source proposal: UTF-8 TXT containing the relevant recipe only.
- Model previews: PNG or JPEG; include reference URLs and credits.

No ZIP archives, installers, executable scripts or files, macros, HTML, active SVG, external packages, compiled meshes, or proprietary CAD files. Do not send entire repositories or unrelated changes. For a primary source in PDF or another format, link to the official source rather than uploading the document.

## Prepare a local preview

Install Git and Node.js 22 or newer. You can work in your own local clone, without writing to the official repository:

```sh
git clone https://github.com/makvanser/arch-history.git
cd arch-history
npm test
```

The test compiles the object corpus, validates recipes and packed meshes, and builds a preview at exports/site/index.html. No npm packages or Bob are needed for the ordinary build with checked-in meshes. Work in your own copy; edit src/objects/<id>.json and the model recipe as appropriate. The root HTML, JavaScript and CSS are the deployed static site. The editable source snapshot may contain revisions awaiting publication. Test both languages.

Optional browser validation:

```sh
npm install
npx playwright install chromium
npm run qa:ui
npm run qa:models
```

Microsoft Edge is also supported if already installed; set ATLAS_BROWSER_CHANNEL=msedge. Send the finished files and visual checks only through the private channel agreed with the owner, not generated website bundles.

## How the owner reviews submissions

1. The owner assesses sources, licensing, historical accuracy and relevance.
2. Files, links and instructions inside submissions are treated as untrusted. Inspect and validate materials before running any code; reject suspicious changes, unexpected file types, embedded code and remote dependencies. Do not import an entire submitted folder.
3. Regenerate an accepted model from reviewed code in an isolated environment without access to credentials or personal files. Validate JSON, meshes, visual checks and both languages.
4. Only the owner prepares and authorizes the final commit and release. There is no automatic file import or merging.

See the [maintainer review checklist](docs/submission-review.md). A submission is a proposal, not guaranteed publication; the owner may request revisions or decline it.

## Licensing and rights approval

Original software remains AGPL-3.0-only. Previously released original content retains CC BY-SA 4.0. Only separately identified original, newly released, right-controlled educational content is offered under CC BY-NC-SA 4.0. Individual third-party works and explicitly licensed diagram assets retain their actual terms. See [content licensing](LICENSE-CONTENT.md), [the component register](CONTENT-LICENSES.json) and [third-party notices](THIRD_PARTY_NOTICES.md).

For an accepted contribution, agree the public name and role, exact identified current files and hashes, evidence of permissions, source credits and AI assistance, and the public license in writing before publication. A separate optional commercial authorization and agreed compensation/rights distribution are needed for paid commercial licensing of that contribution. Submission or public-license permission alone does not supply that authority. See the [intake checklist](CONTRIBUTOR-AGREEMENT.md). Do not submit protected material without permission, and never publish private agreements.
