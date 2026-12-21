# Contributing

This repository holds the palette and the spec. Ports live in their own repositories under [nott-theme](https://github.com/nott-theme). Issues and pull requests are welcome in both.

## Changing the palette

1. Edit [`palette/palette.json`](palette/palette.json) and nothing else by hand. Every format, the tables in the README and the spec, and the images in `assets/` come from it.
2. Run `node scripts/build.mjs`. It refuses a palette that breaks the rules in [SPEC.md](SPEC.md#accessibility).
3. Commit the source and the rebuilt files together. CI runs `node scripts/build.mjs --check` and fails if they differ.

A colour change needs a reason in the pull request: what was hard to read, in which app and language, and the numbers before and after. Changes that only follow taste are unlikely to be merged, because every port has to follow them.

## Starting a port

Open a [port request](https://github.com/nott-theme/nott/issues/new?template=port-request.yml) first, so that two people do not build the same port. Once it is agreed, the port gets a repository under the organisation.

### Checklist

- [ ] The repository is named `nott-theme/<app>`, in lower case with hyphens: `vscode`, `terminal-app`, `windows-terminal`.
- [ ] All three variants are included, named NOTT Nótt, NOTT Rökkr and NOTT Dagr (NOTT Nott and NOTT Rokkr where the app cannot show the accents), with the file names `nott`, `rokkr` and `dagr`.
- [ ] Every colour comes from [`palette/palette.json`](palette/palette.json). Transparency is allowed where the app needs it; new colours are not.
- [ ] Syntax follows the [rules in the spec](SPEC.md#syntax). If the app has its own token types, each one maps to the role it covers.
- [ ] The interface follows [Making a port](SPEC.md#making-a-port): Base for the editor, Night for the frame, Core only for the caret, and Core fill with a white label for primary buttons.
- [ ] Terminal ports set all 16 ANSI colours, the cursor and the selection, and do not brighten bold text.
- [ ] [`samples/watch.ts`](samples/watch.ts) shows every colour listed under [Test file](SPEC.md#test-file).
- [ ] The README is [`template/README.md`](template/README.md) with the placeholders filled in and nothing else changed except the install steps.
- [ ] `screenshot.png` shows the test file in the three variants, Nótt, Rökkr and Dagr from left to right.
- [ ] The install steps were tested on a clean profile or a fresh install of the app.
- [ ] `LICENSE` is MIT with the line `Copyright (c) 2026 NOTT`.

### Screenshots

Take them with the test file open, a monospace font at 14 px or the app's default, and no panels or plugins beyond what the app shows on a fresh install. Save one PNG with the three variants side by side, at 2x, under 1 MB.

## Building

You need Node 18 or later. To render the PNGs you also need `rsvg-convert`:

```sh
brew install librsvg          # macOS
sudo apt install librsvg2-bin # Debian and Ubuntu
```

The PNGs come out of the same SVGs every time, but different versions of librsvg can differ by a few pixels, so `--check` does not compare them. The social preview uses the Geist font if it is installed.

## Style

Docs are written in British English, in short plain sentences. Say what a thing does and leave out how good it is.
