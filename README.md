<p align="center">
  <img src="assets/mascot-round.svg" width="160" height="160" alt="The NOTT theme mascot: a robot with a CRT head, winking with a caret">
</p>

<h1 align="center">NOTT theme</h1>

<p align="center">
  A dark, a graphite and a light colour scheme for editors, terminals, Obsidian and Telegram.<br>
  <a href="https://nottlab.org/theme">nottlab.org/theme</a> · <a href="SPEC.md">Spec</a> · <a href="#ports">Ports</a> · <a href="CONTRIBUTING.md">Contributing</a>
</p>

NOTT theme is one palette that every port applies the same way. Each colour has one job, so keywords are rose and strings are yellow in every app. All accents reach 7:1 contrast on Nótt and 4.5:1 on Rökkr and Dagr, and they stay distinguishable for people with the common forms of colour blindness. This repository holds the palette and the spec that ports follow, with a build script that checks both.

## Variants

**Nótt** is the dark variant. In Norse myth Nótt is the night. The editor sits on `#151517` inside a black frame.

<p><img src="palette/svg/nott.svg" alt="The Nótt palette: eight accents, comment and text on the top row, interface colours below"></p>

**Rökkr** is the graphite variant. Rökkr is the twilight, the hour between Nótt and Dagr. The editor sits on `#242424` inside a `#181818` frame, the greys of the NOTT console, with Nótt's accents.

<p><img src="palette/svg/rokkr.svg" alt="The Rökkr palette: eight accents, comment and text on the top row, interface colours below"></p>

**Dagr** is the light variant. Dagr is the day, and in the myth he is Nótt's son. The editor is white inside a `#F3F3F6` frame.

<p><img src="palette/svg/dagr.svg" alt="The Dagr palette: eight accents, comment and text on the top row, interface colours below"></p>

## Palette

The full table, with RGB, OKLCH, ANSI colours and the syntax rules, is in [SPEC.md](SPEC.md).

### Nótt

<!-- build:readme-nott -->
| Colour | Hex | Role |
| --- | --- | --- |
| <img src="palette/svg/swatch/nott-night.svg" width="14" height="14" alt=""> Night | `#000000` | Window frame |
| <img src="palette/svg/swatch/nott-base.svg" width="14" height="14" alt=""> Base | `#151517` | Editor background |
| <img src="palette/svg/swatch/nott-raised.svg" width="14" height="14" alt=""> Raised | `#1E1E21` | Current line, popovers |
| <img src="palette/svg/swatch/nott-line.svg" width="14" height="14" alt=""> Line | `#2B2B2F` | Dividers |
| <img src="palette/svg/swatch/nott-selection.svg" width="14" height="14" alt=""> Selection | `#37324E` | Selection |
| <img src="palette/svg/swatch/nott-muted.svg" width="14" height="14" alt=""> Muted | `#686870` | Line numbers |
| <img src="palette/svg/swatch/nott-fg.svg" width="14" height="14" alt=""> Foreground | `#ECECF0` | Text |
| <img src="palette/svg/swatch/nott-fg2.svg" width="14" height="14" alt=""> Foreground 2 | `#BABAC0` | Secondary text |
| <img src="palette/svg/swatch/nott-comment.svg" width="14" height="14" alt=""> Comment | `#828FA1` | Comments |
| <img src="palette/svg/swatch/nott-rose.svg" width="14" height="14" alt=""> Rose | `#FD86A6` | Keywords, storage |
| <img src="palette/svg/swatch/nott-red.svg" width="14" height="14" alt=""> Red | `#FD7D55` | Errors, deletions |
| <img src="palette/svg/swatch/nott-orange.svg" width="14" height="14" alt=""> Orange | `#FDA66F` | Numbers, parameters |
| <img src="palette/svg/swatch/nott-yellow.svg" width="14" height="14" alt=""> Yellow | `#F6D768` | Strings |
| <img src="palette/svg/swatch/nott-emerald.svg" width="14" height="14" alt=""> Emerald | `#71E5AC` | Functions |
| <img src="palette/svg/swatch/nott-cyan.svg" width="14" height="14" alt=""> Cyan | `#61EDED` | Built-ins, regex, tags |
| <img src="palette/svg/swatch/nott-blue.svg" width="14" height="14" alt=""> Blue | `#99C1FD` | Classes, types |
| <img src="palette/svg/swatch/nott-violet.svg" width="14" height="14" alt=""> Violet | `#9E95FC` | this, self, constants |
| <img src="palette/svg/swatch/nott-core.svg" width="14" height="14" alt=""> Core | `#F43F5E` | Caret |
| <img src="palette/svg/swatch/nott-core-fill.svg" width="14" height="14" alt=""> Core fill | `#DF274E` | Primary button fill |
<!-- /build:readme-nott -->

### Rökkr

<!-- build:readme-rokkr -->
| Colour | Hex | Role |
| --- | --- | --- |
| <img src="palette/svg/swatch/rokkr-night.svg" width="14" height="14" alt=""> Night | `#181818` | Window frame |
| <img src="palette/svg/swatch/rokkr-base.svg" width="14" height="14" alt=""> Base | `#242424` | Editor background |
| <img src="palette/svg/swatch/rokkr-raised.svg" width="14" height="14" alt=""> Raised | `#2A2A2A` | Current line, popovers |
| <img src="palette/svg/swatch/rokkr-line.svg" width="14" height="14" alt=""> Line | `#363636` | Dividers |
| <img src="palette/svg/swatch/rokkr-selection.svg" width="14" height="14" alt=""> Selection | `#423C5D` | Selection |
| <img src="palette/svg/swatch/rokkr-muted.svg" width="14" height="14" alt=""> Muted | `#747474` | Line numbers |
| <img src="palette/svg/swatch/rokkr-fg.svg" width="14" height="14" alt=""> Foreground | `#EEEEEE` | Text |
| <img src="palette/svg/swatch/rokkr-fg2.svg" width="14" height="14" alt=""> Foreground 2 | `#C2C2C2` | Secondary text |
| <img src="palette/svg/swatch/rokkr-comment.svg" width="14" height="14" alt=""> Comment | `#8F9CAE` | Comments |
| <img src="palette/svg/swatch/rokkr-rose.svg" width="14" height="14" alt=""> Rose | `#FD86A6` | Keywords, storage |
| <img src="palette/svg/swatch/rokkr-red.svg" width="14" height="14" alt=""> Red | `#FD7D55` | Errors, deletions |
| <img src="palette/svg/swatch/rokkr-orange.svg" width="14" height="14" alt=""> Orange | `#FDA66F` | Numbers, parameters |
| <img src="palette/svg/swatch/rokkr-yellow.svg" width="14" height="14" alt=""> Yellow | `#F6D768` | Strings |
| <img src="palette/svg/swatch/rokkr-emerald.svg" width="14" height="14" alt=""> Emerald | `#71E5AC` | Functions |
| <img src="palette/svg/swatch/rokkr-cyan.svg" width="14" height="14" alt=""> Cyan | `#61EDED` | Built-ins, regex, tags |
| <img src="palette/svg/swatch/rokkr-blue.svg" width="14" height="14" alt=""> Blue | `#99C1FD` | Classes, types |
| <img src="palette/svg/swatch/rokkr-violet.svg" width="14" height="14" alt=""> Violet | `#9E95FC` | this, self, constants |
| <img src="palette/svg/swatch/rokkr-core.svg" width="14" height="14" alt=""> Core | `#F43F5E` | Caret |
| <img src="palette/svg/swatch/rokkr-core-fill.svg" width="14" height="14" alt=""> Core fill | `#DF274E` | Primary button fill |
<!-- /build:readme-rokkr -->

### Dagr

<!-- build:readme-dagr -->
| Colour | Hex | Role |
| --- | --- | --- |
| <img src="palette/svg/swatch/dagr-night.svg" width="14" height="14" alt=""> Night | `#F3F3F6` | Window frame |
| <img src="palette/svg/swatch/dagr-base.svg" width="14" height="14" alt=""> Base | `#FFFFFF` | Editor background |
| <img src="palette/svg/swatch/dagr-raised.svg" width="14" height="14" alt=""> Raised | `#F9F9FA` | Current line, popovers |
| <img src="palette/svg/swatch/dagr-line.svg" width="14" height="14" alt=""> Line | `#DFDFE3` | Dividers |
| <img src="palette/svg/swatch/dagr-selection.svg" width="14" height="14" alt=""> Selection | `#E0DBFC` | Selection |
| <img src="palette/svg/swatch/dagr-muted.svg" width="14" height="14" alt=""> Muted | `#888890` | Line numbers |
| <img src="palette/svg/swatch/dagr-fg.svg" width="14" height="14" alt=""> Foreground | `#17171B` | Text |
| <img src="palette/svg/swatch/dagr-fg2.svg" width="14" height="14" alt=""> Foreground 2 | `#4F4F55` | Secondary text |
| <img src="palette/svg/swatch/dagr-comment.svg" width="14" height="14" alt=""> Comment | `#5B697B` | Comments |
| <img src="palette/svg/swatch/dagr-rose.svg" width="14" height="14" alt=""> Rose | `#BC1F4F` | Keywords, storage |
| <img src="palette/svg/swatch/dagr-red.svg" width="14" height="14" alt=""> Red | `#D33E0D` | Errors, deletions |
| <img src="palette/svg/swatch/dagr-orange.svg" width="14" height="14" alt=""> Orange | `#954808` | Numbers, parameters |
| <img src="palette/svg/swatch/dagr-yellow.svg" width="14" height="14" alt=""> Yellow | `#8E6C0B` | Strings |
| <img src="palette/svg/swatch/dagr-emerald.svg" width="14" height="14" alt=""> Emerald | `#0D7C59` | Functions |
| <img src="palette/svg/swatch/dagr-cyan.svg" width="14" height="14" alt=""> Cyan | `#137C96` | Built-ins, regex, tags |
| <img src="palette/svg/swatch/dagr-blue.svg" width="14" height="14" alt=""> Blue | `#3764CD` | Classes, types |
| <img src="palette/svg/swatch/dagr-violet.svg" width="14" height="14" alt=""> Violet | `#793CBB` | this, self, constants |
| <img src="palette/svg/swatch/dagr-core.svg" width="14" height="14" alt=""> Core | `#F43F5E` | Caret |
| <img src="palette/svg/swatch/dagr-core-fill.svg" width="14" height="14" alt=""> Core fill | `#DF274E` | Primary button fill |
<!-- /build:readme-dagr -->

### Formats

The build writes the palette in these formats, from [`palette/palette.json`](palette/palette.json):

| Format | File |
| --- | --- |
| CSS custom properties | [`palette/css/nott.css`](palette/css/nott.css) |
| Sass | [`palette/scss/_nott.scss`](palette/scss/_nott.scss) |
| Less | [`palette/less/nott.less`](palette/less/nott.less) |
| Tailwind CSS 3 preset | [`palette/tailwind/preset.cjs`](palette/tailwind/preset.cjs) |
| Tailwind CSS 4 theme | [`palette/tailwind/theme.css`](palette/tailwind/theme.css) |
| Design tokens (DTCG) | [`palette/tokens/`](palette/tokens) |
| GIMP, Inkscape and Krita | [`palette/gimp/`](palette/gimp) |
| SVG palette strips | [`palette/svg/`](palette/svg) |

## Ports

Each port lives in its own repository under [github.com/nott-theme](https://github.com/nott-theme). To ask for a new one, open a [port request](https://github.com/nott-theme/nott/issues/new?template=port-request.yml).

<!-- build:readme-ports -->
### Editors

| Port | Repository |
| --- | --- |
| Visual Studio Code | [nott-theme/vscode](https://github.com/nott-theme/vscode) |
| Neovim | [nott-theme/neovim](https://github.com/nott-theme/neovim) |
| Zed | [nott-theme/zed](https://github.com/nott-theme/zed) |
| Sublime Text | [nott-theme/sublime-text](https://github.com/nott-theme/sublime-text) |
| Obsidian | [nott-theme/obsidian](https://github.com/nott-theme/obsidian) |
| JetBrains IDEs | Soon |

### Terminals

| Port | Repository |
| --- | --- |
| Ghostty | [nott-theme/ghostty](https://github.com/nott-theme/ghostty) |
| iTerm2 | [nott-theme/iterm2](https://github.com/nott-theme/iterm2) |
| Terminal.app | [nott-theme/terminal-app](https://github.com/nott-theme/terminal-app) |
| WezTerm | [nott-theme/wezterm](https://github.com/nott-theme/wezterm) |
| kitty | [nott-theme/kitty](https://github.com/nott-theme/kitty) |
| Alacritty | [nott-theme/alacritty](https://github.com/nott-theme/alacritty) |
| Windows Terminal | [nott-theme/windows-terminal](https://github.com/nott-theme/windows-terminal) |
| Warp | [nott-theme/warp](https://github.com/nott-theme/warp) |

### Telegram

| Port | Repository |
| --- | --- |
| Telegram for macOS | [nott-theme/telegram-macos](https://github.com/nott-theme/telegram-macos) |
| Telegram Desktop for Windows and Linux | [nott-theme/telegram-desktop](https://github.com/nott-theme/telegram-desktop) |
| Telegram for iOS | [nott-theme/telegram-ios](https://github.com/nott-theme/telegram-ios) |
| Telegram for Android | [nott-theme/telegram-android](https://github.com/nott-theme/telegram-android) |

### Wallpapers

| Port | Repository |
| --- | --- |
| Wallpapers | [nott-theme/wallpapers](https://github.com/nott-theme/wallpapers) |
<!-- /build:readme-ports -->

## Building

The build needs Node 18 or later and no packages. It checks the palette, then writes every format, the tables in this README and in the spec, and the images in `assets/`.

```sh
node scripts/build.mjs          # check and write
node scripts/build.mjs --check  # check, and fail if any file is out of date
```

PNGs are rendered with `rsvg-convert` from librsvg. Without it the build still writes everything else.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you change a colour or start a port.

## Licence

[MIT](LICENSE). Made by [NOTT](https://nottlab.org). The theme's page is [nottlab.org/theme](https://nottlab.org/theme).
