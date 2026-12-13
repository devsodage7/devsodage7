# Orbitfolio

Make a GitHub profile banner and a matching Markdown introduction in one browser tab.

[Download the editor](https://raw.githubusercontent.com/devsodage7/devsodage7/main/orbitfolio/index.html) with **Save link as** and open `index.html` in your browser. You can also download the repository ZIP and open the file locally.

1. Replace the sample name, GitHub username, headline and bio.
2. Choose Ion, Paper or Ember, then switch between Orbit and Spiral.
3. Enter one project per line, for example `designcalc | Machine design toolkit`. Use repositories owned by the username you entered.
4. Save both files. Check the Markdown and merge any existing profile text you want to keep.
5. Commit `banner.svg` and `README.md` together at the root of your public GitHub repository named after your username.

The editor runs locally. It has no dependencies, account connection, analytics or background jobs. It checks the format of repository names. Check that the links exist before publishing. Changes disappear when you close the tab.

## How it works

The Orbit pattern rotates 42 offset ellipses. Spiral turns and shrinks rounded squares. The SVG uses native text and a two-color gradient. Edit the palette map in `banner()` to add colors, then add a matching option to the palette selector. The `generate()` function creates project links and Markdown separately from the illustration.

## Quick checks

Try both shapes with all three palettes. Enter a name containing an ampersand and check the exported image. A project named `../demo` should disable both downloads. Clear the projects field and the Projects heading should disappear.

[Example profile](https://github.com/devsodage7)
