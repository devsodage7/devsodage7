# Orbitfolio

An offline GitHub profile editor with a matching Node generator. [See the example profile](https://github.com/devsodage7).

![Orbitfolio example](../art/intro-dark.svg)

## Make a profile

1. [Save the full editor](https://raw.githubusercontent.com/devsodage7/devsodage7/main/orbitfolio/studio.html) using **Save link as**. Open the HTML file locally in a modern browser. No install, analytics, login or API key.
2. Replace every example field, including the links, project paths, location and footnote. Separate columns with a vertical bar. Project paths are relative to your GitHub account. Buttons use HTTPS. Enter up to three per row.
3. Preview Ion, Jade and Ember in both themes and at phone width. Switch motion off for static cards. Motion also respects reduced-motion preferences in supported viewers.
4. Download the ZIP and extract it. Review all public text and URLs before committing. Keep a backup of any existing README. Place README.md and art/ at the root of a public repository matching your username.
5. Save the two JSON files for future edits. The ZIP contains a static snapshot. The editor clears sample activity when the username changes. No edits are stored after the tab closes.

For a single standalone banner, [save the compact editor](https://raw.githubusercontent.com/devsodage7/devsodage7/main/orbitfolio/index.html).

## Refresh from source

Copy render.mjs and generate.mjs into orbitfolio/ beside your exported JSON. From the repository root with Node 22 or newer:

```sh
node orbitfolio/generate.mjs
node orbitfolio/generate.mjs --refresh
```

Both commands regenerate README.md and art/. The second searches GitHub for authored commits in public repositories owned by your username. It uses UTC author dates over 84 days and counts consecutive active days through the snapshot date. This differs from GitHub's contribution calendar. Search indexing can lag. Incomplete searches and results over 1,000 stop the refresh. Without a token the public API has a lower rate limit.

The example workflow in .github/workflows/orbitfolio.yml uses the built-in GitHub token and runs daily at 01:43 UTC or on manual dispatch. It commits generated changes, so review it before enabling. Edit profile.json for ongoing changes. Manual README edits are overwritten on regeneration.

## Design

The monogram sits inside 42 rotating ellipses. Bearing and signal illustrations are decorative, with no simulated benchmark numbers. Each card has a plain-text alternative. The text view below the graphics keeps project links available in readers that hide SVGs.
