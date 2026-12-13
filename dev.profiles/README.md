# dev.profiles

Build a GitHub profile with animated cards, project links and light and dark themes. The editor works offline in a browser. You do not need Node, a GitHub token or a paid account to design and export a profile.

**[Download the project ZIP](https://github.com/devsodage7/devsodage7/archive/refs/heads/main.zip)** · [View the example](https://github.com/devsodage7) · [Full editor file](./studio.html) · [Banner only](./index.html)

![Profile preview for Devraj Sodage](../art/intro-dark.svg)

## Start here

1. Download the project ZIP above. On Windows, right-click it and choose **Extract All**.
2. Open the extracted folder, then **dev.profiles → studio.html**. Double-click the file to open it in Chrome, Edge or Firefox.
3. Under **Quick start**, fill in four fields. For a repository at `github.com/asha7/my-app`, use the example below.

| Field | Example |
| --- | --- |
| Your name | Asha Patil |
| GitHub username | asha7 |
| Headline | Android developer |
| One repo name | my-app |

4. Click **Create my draft**. This replaces the example with your details. Edit the project description, add your skills and choose Ion, Jade or Ember. Try **Dark preview** and **Phone width**. Turn off **Motion** for static artwork.
5. Click **Download profile ZIP**. Extract this second ZIP. It contains your own README, artwork and settings. Keep the settings for later.

**Hindi quick guide** — Pehli ZIP extract karke `dev.profiles/studio.html` kholo. Apna naam, GitHub username, headline aur ek repo ka naam likho. **Create my draft** dabao. Preview check karke **Download profile ZIP** karo. Dusri ZIP extract karo aur uska `README.md` aur `art` folder profile repo mein saath upload karo.

## Publish on GitHub

1. Sign in and open [your repositories](https://github.com/settings/repositories). If you already have a public repository named exactly like your username, use it and back up its README before making changes.
2. Otherwise [create a public repository](https://github.com/new) with your username as its name. For example, Asha would use `asha7/asha7`.
3. Choose **Add file → Upload files**, or the upload link in an empty repository. Drag your exported **README.md** and **art/** folder together into the repository root. Keep the folder structure. Upload the extracted files, not the ZIP.
4. Review the changes and click **Commit changes**. Open your GitHub profile and test each link. [GitHub profile README help](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme)

## Customize the cards

Use one entry per line. The vertical bar separates fields. Clear optional sections to hide them. Use HTTPS links and only include information you want public.

| Editor field | Example line |
| --- | --- |
| About me | I build Android apps for students. |
| Skills | Code \| Kotlin \| Python |
| Top or bottom link | Website \| https://example.com |
| Project | Study timer \| my-app \| Kotlin \| Plan a study session. |
| Showcase | Demo \| Study timer \| See the app in action \| https://example.com \| signal |

Use up to three links per row. Showcase illustrations are decorative. Choose `bearing` for a rotating bearing or `signal` for a waveform. Project paths belong to the username you enter. The editor checks the format, so verify that each repository exists.

## Edit again

Open **studio.html → Open a saved profile or learn how to publish**. Choose **dev.profiles/profile.json** from your exported ZIP after extraction. Activity is separate. Paste your saved activity.json into **Activity snapshot** if needed. Export again before closing the tab. The editor does not save your changes online.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| GitHub shows HTML code | Download and extract the ZIP first, then open studio.html on your computer. |
| Export is disabled | Read the message above the editor. Check the username, required fields, HTTPS links and vertical bars. |
| Cards are missing | Check that art/ and README.md are side by side at the root. File names are case-sensitive. |
| No activity appears | New drafts start without sample counts. Add your own snapshot or use the optional refresh below. |
| Animations are still | Check Motion and the reduced-motion setting on your device. Some image viewers only show static previews. |

## Optional automatic activity updates

The normal export is a static snapshot. To use automation, keep your exported **dev.profiles/** settings folder in your profile repository. Copy [render.mjs](./render.mjs) and [generate.mjs](./generate.mjs) into it. Use Node 22 or newer from the repository root.

```sh
node dev.profiles/generate.mjs
node dev.profiles/generate.mjs --refresh
```

The first command rebuilds README.md and art/ from saved settings. The second also retrieves public commits authored by the username in repositories it owns. It uses UTC author dates across 84 days. The current streak ends on the snapshot date. GitHub's contribution calendar also counts other activities. Incomplete searches or more than 1,000 results stop the refresh.

For daily refreshes, review and copy [the workflow](../.github/workflows/dev.profiles.yml) to the same path in your repository. It uses the built-in GitHub token with contents write access, runs at 07:13 IST daily and supports **Actions → Refresh dev.profiles → Run workflow**. Edit profile.json for permanent changes because regeneration replaces README.md. Never paste a token into the editor.
