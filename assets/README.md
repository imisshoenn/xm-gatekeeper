<p align="center">
  <img src="../docs/logo.png" width="96" alt="Picture challenge assets">
</p>

<h1 align="center">Picture challenge assets</h1>

<p align="center">
  Build, validate and replace the picture boards used by XM Gatekeeper.
</p>

<p align="center">
  <a href="../README.md#quick-start">Bot setup</a> &nbsp;·&nbsp;
  <a href="#build-a-test-bank">Test bank</a> &nbsp;·&nbsp;
  <a href="#replace-a-bank">Replacement</a>
</p>

Each board relies on the images and translated labels in its manifest. Deploy or roll back the images, manifest and board bank as one release.

**The ten bundled shapes are for testing.** They let you try a complete Telegram join without distributing game artwork. Replace them with reviewed artwork before production.

<p align="center">
  <img src="source/circle.svg" width="54" alt="circle">  <img src="source/diamond.svg" width="54" alt="diamond">  <img src="source/heart.svg" width="54" alt="heart">  <img src="source/star.svg" width="54" alt="star">  <img src="source/crescent.svg" width="54" alt="crescent">
</p>

## Build a test bank

Install the [project dependencies](../README.md#quick-start) first. Run these commands from the repository root with no production `ASSETS_DIR` override.

```sh
npm run assets:build
npm run assets:validate
npm run boards:build -- assets/board-bank 40
```

| Input or output | Purpose |
| --- | --- |
| [source/](source/) and [items.json](source/items.json) | Tracked SVG artwork, IDs and translations |
| `items/*.png` | Generated 256 × 256 images |
| `manifest.json` | A release identifier and an array of item records |
| `board-bank/` | Generated boards for that release |

Generated files stay out of Git.

The [builder](../scripts/build-board-bank.mjs) requires a new output directory and at least one board per approved target. The upper limit is 5,000 boards.

## Prepare your own collection

Start with at least eight distinct items you have permission to redistribute.

The demo builder writes its own images and manifest. Keep custom originals and your production asset directory separate from its output.

The [manifest reader](../scripts/assets.mjs) expects a string `release` and an `items` array. Each item needs the following fields.

| Fields | What to supply |
| --- | --- |
| `id`, `labels` | A unique ID of 1–40 lowercase letters, digits or hyphens. Include labels for `en`, `zh-HK`, `zh-TW` and `zh-CN`. |
| `localRelativePath`, `sha256` | An image inside the asset root, at most 2 MiB, and the SHA-256 digest of its exact bytes. |
| `originalSourceUrl`, `articleUrl`, `filePageUrl` | The original file and its source pages. |
| `creator`, `rightsHolder`, `licenceName`, `licenceUrl` | Authorship, ownership and applicable terms. |
| `attributionText`, `permissionEvidencePath`, `modifications` | Required credit, evidence of permission and an array of changes. |
| `reviewedBy`, `reviewedAt`, `approval` | Reviewer, review date and one of `pending`, `approved` or `rejected`. |

Only approved items enter the bank. Keep licence notices and permission records with the release.

A public image URL alone does not establish redistribution rights.

Questions normally use the translated item label. IDs in [FUNCTION_ITEMS](../scripts/captcha.mjs) can also receive a question about the item’s function. Check the corresponding [translations](../messages.json) when adding such an ID.

## Replace a bank

1. Stage the new images and manifest under `assets/` in a separate build checkout. The board builder reads that directory even if the running bot uses a different asset root.
2. Run `npm run assets:validate` against the staged assets. Build into a fresh directory, for example `npm run boards:build -- assets/board-bank-v2 300`.
3. Stop the bot. Retain the previous release together. Install the new images, manifest and generated directory as `items/`, `manifest.json` and `board-bank/` under the configured `ASSETS_DIR`.
4. Run `./bin/gatekeeper check` from the configured working directory. Restart only after the check passes. If it fails, restore the previous set together.

Rebuild after changing images, hashes or labels. The bot checks the bank against its manifest. See [deployment](../docs/deployment.md) for the runtime layout.

The original demo shapes use the repository’s [MIT + NO CLAUDE licence](../LICENSE).
