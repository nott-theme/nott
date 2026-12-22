# NOTT theme spec

Version 0.2.0. This is the reference every port follows. The values come from [`palette/palette.json`](palette/palette.json), and the build rewrites the tables below from that file, so the spec and the palette cannot drift apart.

The theme has three variants. **Nótt** is dark, **Rökkr** is graphite and **Dagr** is light. Each colour keeps the same job in all three, so a port maps roles once and fills in three sets of values.

- [Palette](#palette)
- [Current line](#current-line)
- [ANSI colours](#ansi-colours)
- [Interface colours](#interface-colours)
- [Functional colours](#functional-colours)
- [Syntax](#syntax)
- [Styling](#styling)
- [Accessibility](#accessibility)
- [Test file](#test-file)
- [Making a port](#making-a-port)
- [Ports](#ports)

## Palette

This table holds the text colours, the eight accents, Core and Core fill. Their contrast is in [Accessibility](#accessibility).

<!-- build:spec-palette -->
| Colour | Nótt | Rökkr | Dagr | Usage |
| --- | --- | --- | --- | --- |
| Foreground | `#ECECF0` | `#EEEEEE` | `#17171B` | Variables, properties, operators, punctuation and any token without a rule. |
| Foreground&nbsp;2 | `#BABAC0` | `#C2C2C2` | `#4F4F55` | Inactive tabs, labels, the current line number and other secondary text. |
| Comment | `#828FA1` | `#8F9CAE` | `#5B697B` | Comments and doc blocks, in italic. |
| Rose | `#FD86A6` | `#FD86A6` | `#BC1F4F` | Keywords, storage and control flow, template braces, headings in prose. |
| Red | `#FD7D55` | `#FD7D55` | `#D33E0D` | Invalid code and deleted lines. It sits far enough from rose that an error never reads as a keyword. |
| Orange | `#FDA66F` | `#FDA66F` | `#954808` | Numbers, booleans and null. Parameters, in italic. |
| Yellow | `#F6D768` | `#F6D768` | `#8E6C0B` | Strings, and code inside prose. |
| Emerald | `#71E5AC` | `#71E5AC` | `#0D7C59` | Functions and methods, where they are defined and where they are called. Inserted lines. |
| Cyan | `#61EDED` | `#61EDED` | `#137C96` | Built-in types and objects, regular expressions, escapes, tags and attributes. |
| Blue | `#99C1FD` | `#99C1FD` | `#3764CD` | Classes, types, interfaces and namespaces. Links. |
| Violet | `#9E95FC` | `#9E95FC` | `#793CBB` | this, self and super, named constants, enum members and type parameters, in italic. |
| Core | `#F43F5E` | `#F43F5E` | `#F43F5E` | The caret and the mark. Never text, and never a fill under text. |
| Core&nbsp;fill | `#DF274E` | `#DF274E` | `#DF274E` | Primary buttons and filled badges with text, always under a white label. Core darkened just enough for white to reach 4.5:1. |
<!-- /build:spec-palette -->

Core is the rose of the NOTT mark, the same in every variant. In an app it colours the caret and nothing else. Core fill is Core darkened just enough for a white label to reach 4.5:1, and it is the fill of primary buttons and of filled badges with text. Text in rose uses the Rose accent, which is tuned for reading on each base.

### Nótt values

<!-- build:spec-values-nott -->
| Colour | Hex | RGB | OKLCH |
| --- | --- | --- | --- |
| Foreground | <img src="palette/svg/swatch/nott-fg.svg" width="14" height="14" alt=""> `#ECECF0` | 236, 236, 240 | `oklch(0.944 0.005 286.3)` |
| Foreground 2 | <img src="palette/svg/swatch/nott-fg2.svg" width="14" height="14" alt=""> `#BABAC0` | 186, 186, 192 | `oklch(0.791 0.008 286.2)` |
| Comment | <img src="palette/svg/swatch/nott-comment.svg" width="14" height="14" alt=""> `#828FA1` | 130, 143, 161 | `oklch(0.646 0.031 256.5)` |
| Rose | <img src="palette/svg/swatch/nott-rose.svg" width="14" height="14" alt=""> `#FD86A6` | 253, 134, 166 | `oklch(0.760 0.147 4.1)` |
| Red | <img src="palette/svg/swatch/nott-red.svg" width="14" height="14" alt=""> `#FD7D55` | 253, 125, 85 | `oklch(0.730 0.166 38.0)` |
| Orange | <img src="palette/svg/swatch/nott-orange.svg" width="14" height="14" alt=""> `#FDA66F` | 253, 166, 111 | `oklch(0.800 0.125 52.4)` |
| Yellow | <img src="palette/svg/swatch/nott-yellow.svg" width="14" height="14" alt=""> `#F6D768` | 246, 215, 104 | `oklch(0.884 0.134 93.9)` |
| Emerald | <img src="palette/svg/swatch/nott-emerald.svg" width="14" height="14" alt=""> `#71E5AC` | 113, 229, 172 | `oklch(0.839 0.134 160.1)` |
| Cyan | <img src="palette/svg/swatch/nott-cyan.svg" width="14" height="14" alt=""> `#61EDED` | 97, 237, 237 | `oklch(0.871 0.120 195.2)` |
| Blue | <img src="palette/svg/swatch/nott-blue.svg" width="14" height="14" alt=""> `#99C1FD` | 153, 193, 253 | `oklch(0.804 0.096 258.3)` |
| Violet | <img src="palette/svg/swatch/nott-violet.svg" width="14" height="14" alt=""> `#9E95FC` | 158, 149, 252 | `oklch(0.721 0.147 286.1)` |
| Core | <img src="palette/svg/swatch/nott-core.svg" width="14" height="14" alt=""> `#F43F5E` | 244, 63, 94 | `oklch(0.645 0.215 16.4)` |
| Core fill | <img src="palette/svg/swatch/nott-core-fill.svg" width="14" height="14" alt=""> `#DF274E` | 223, 39, 78 | `oklch(0.589 0.215 16.4)` |
<!-- /build:spec-values-nott -->

### Rökkr values

Rökkr keeps Nótt's eight accents, Core and the functional colours. Only the grounds, the greys and the comment move: the comment is Nótt's slate made lighter, so it keeps Nótt's contrast on the lighter base.

<!-- build:spec-values-rokkr -->
| Colour | Hex | RGB | OKLCH |
| --- | --- | --- | --- |
| Foreground | <img src="palette/svg/swatch/rokkr-fg.svg" width="14" height="14" alt=""> `#EEEEEE` | 238, 238, 238 | `oklch(0.949 0.000 0.0)` |
| Foreground 2 | <img src="palette/svg/swatch/rokkr-fg2.svg" width="14" height="14" alt=""> `#C2C2C2` | 194, 194, 194 | `oklch(0.814 0.000 0.0)` |
| Comment | <img src="palette/svg/swatch/rokkr-comment.svg" width="14" height="14" alt=""> `#8F9CAE` | 143, 156, 174 | `oklch(0.688 0.030 256.5)` |
| Rose | <img src="palette/svg/swatch/rokkr-rose.svg" width="14" height="14" alt=""> `#FD86A6` | 253, 134, 166 | `oklch(0.760 0.147 4.1)` |
| Red | <img src="palette/svg/swatch/rokkr-red.svg" width="14" height="14" alt=""> `#FD7D55` | 253, 125, 85 | `oklch(0.730 0.166 38.0)` |
| Orange | <img src="palette/svg/swatch/rokkr-orange.svg" width="14" height="14" alt=""> `#FDA66F` | 253, 166, 111 | `oklch(0.800 0.125 52.4)` |
| Yellow | <img src="palette/svg/swatch/rokkr-yellow.svg" width="14" height="14" alt=""> `#F6D768` | 246, 215, 104 | `oklch(0.884 0.134 93.9)` |
| Emerald | <img src="palette/svg/swatch/rokkr-emerald.svg" width="14" height="14" alt=""> `#71E5AC` | 113, 229, 172 | `oklch(0.839 0.134 160.1)` |
| Cyan | <img src="palette/svg/swatch/rokkr-cyan.svg" width="14" height="14" alt=""> `#61EDED` | 97, 237, 237 | `oklch(0.871 0.120 195.2)` |
| Blue | <img src="palette/svg/swatch/rokkr-blue.svg" width="14" height="14" alt=""> `#99C1FD` | 153, 193, 253 | `oklch(0.804 0.096 258.3)` |
| Violet | <img src="palette/svg/swatch/rokkr-violet.svg" width="14" height="14" alt=""> `#9E95FC` | 158, 149, 252 | `oklch(0.721 0.147 286.1)` |
| Core | <img src="palette/svg/swatch/rokkr-core.svg" width="14" height="14" alt=""> `#F43F5E` | 244, 63, 94 | `oklch(0.645 0.215 16.4)` |
| Core fill | <img src="palette/svg/swatch/rokkr-core-fill.svg" width="14" height="14" alt=""> `#DF274E` | 223, 39, 78 | `oklch(0.589 0.215 16.4)` |
<!-- /build:spec-values-rokkr -->

### Dagr values

<!-- build:spec-values-dagr -->
| Colour | Hex | RGB | OKLCH |
| --- | --- | --- | --- |
| Foreground | <img src="palette/svg/swatch/dagr-fg.svg" width="14" height="14" alt=""> `#17171B` | 23, 23, 27 | `oklch(0.206 0.008 285.7)` |
| Foreground 2 | <img src="palette/svg/swatch/dagr-fg2.svg" width="14" height="14" alt=""> `#4F4F55` | 79, 79, 85 | `oklch(0.430 0.010 286.0)` |
| Comment | <img src="palette/svg/swatch/dagr-comment.svg" width="14" height="14" alt=""> `#5B697B` | 91, 105, 123 | `oklch(0.516 0.033 254.8)` |
| Rose | <img src="palette/svg/swatch/dagr-rose.svg" width="14" height="14" alt=""> `#BC1F4F` | 188, 31, 79 | `oklch(0.521 0.190 10.3)` |
| Red | <img src="palette/svg/swatch/dagr-red.svg" width="14" height="14" alt=""> `#D33E0D` | 211, 62, 13 | `oklch(0.579 0.193 35.9)` |
| Orange | <img src="palette/svg/swatch/dagr-orange.svg" width="14" height="14" alt=""> `#954808` | 149, 72, 8 | `oklch(0.491 0.123 51.7)` |
| Yellow | <img src="palette/svg/swatch/dagr-yellow.svg" width="14" height="14" alt=""> `#8E6C0B` | 142, 108, 11 | `oklch(0.550 0.109 86.0)` |
| Emerald | <img src="palette/svg/swatch/dagr-emerald.svg" width="14" height="14" alt=""> `#0D7C59` | 13, 124, 89 | `oklch(0.521 0.107 164.6)` |
| Cyan | <img src="palette/svg/swatch/dagr-cyan.svg" width="14" height="14" alt=""> `#137C96` | 19, 124, 150 | `oklch(0.544 0.095 220.3)` |
| Blue | <img src="palette/svg/swatch/dagr-blue.svg" width="14" height="14" alt=""> `#3764CD` | 55, 100, 205 | `oklch(0.531 0.170 264.0)` |
| Violet | <img src="palette/svg/swatch/dagr-violet.svg" width="14" height="14" alt=""> `#793CBB` | 121, 60, 187 | `oklch(0.500 0.191 301.9)` |
| Core | <img src="palette/svg/swatch/dagr-core.svg" width="14" height="14" alt=""> `#F43F5E` | 244, 63, 94 | `oklch(0.645 0.215 16.4)` |
| Core fill | <img src="palette/svg/swatch/dagr-core-fill.svg" width="14" height="14" alt=""> `#DF274E` | 223, 39, 78 | `oklch(0.589 0.215 16.4)` |
<!-- /build:spec-values-dagr -->

## Current line

The line under the caret takes the Raised colour across the full width of the editor. It is one step lighter than the base on Nótt and Rökkr and one step darker on Dagr, easy to find and quieter than the selection.

<!-- build:spec-current-line -->
|  | Nótt | Rökkr | Dagr |
| --- | --- | --- | --- |
| Current line | <img src="palette/svg/swatch/nott-raised.svg" width="14" height="14" alt=""> `#1E1E21` | <img src="palette/svg/swatch/rokkr-raised.svg" width="14" height="14" alt=""> `#2A2A2A` | <img src="palette/svg/swatch/dagr-raised.svg" width="14" height="14" alt=""> `#F9F9FA` |
| Foreground on it | 14.1:1 | 12.3:1 | 16.9:1 |
| Lowest accent on it | 6.4:1 (Violet) | 5.5:1 (Violet) | 4.4:1 (Red) |
<!-- /build:spec-current-line -->

Some accents lose a little contrast on the current line. We accept that: the line moves with the caret, so no token stays on it for long.

## ANSI colours

Terminals get 16 colours. Slots 1 to 6 are accents: green is Emerald, magenta is Rose, and the others share their names. Bright black is the comment colour, so git and test output use the same colours as the editor. Each bright slot is one step stronger than its normal slot: lighter on Nótt and Rökkr, darker on Dagr.

ANSI black is Line, so it stays close to the base on purpose. Every other slot reaches 4.5:1 on the base.

On Dagr the two ends swap places. ANSI black is the light Line grey and ANSI white is the dark Foreground, so a program that prints white text stays readable on a white background.

<!-- build:spec-ansi -->
| Slot | Name | Nótt | Rökkr | Dagr | Source |
| --- | --- | --- | --- | --- | --- |
| 0 | black | <img src="palette/svg/swatch/nott-ansi-0.svg" width="14" height="14" alt=""> `#2B2B2F` | <img src="palette/svg/swatch/rokkr-ansi-0.svg" width="14" height="14" alt=""> `#363636` | <img src="palette/svg/swatch/dagr-ansi-0.svg" width="14" height="14" alt=""> `#DFDFE3` | Line |
| 1 | red | <img src="palette/svg/swatch/nott-ansi-1.svg" width="14" height="14" alt=""> `#FD7D55` | <img src="palette/svg/swatch/rokkr-ansi-1.svg" width="14" height="14" alt=""> `#FD7D55` | <img src="palette/svg/swatch/dagr-ansi-1.svg" width="14" height="14" alt=""> `#D33E0D` | Red |
| 2 | green | <img src="palette/svg/swatch/nott-ansi-2.svg" width="14" height="14" alt=""> `#71E5AC` | <img src="palette/svg/swatch/rokkr-ansi-2.svg" width="14" height="14" alt=""> `#71E5AC` | <img src="palette/svg/swatch/dagr-ansi-2.svg" width="14" height="14" alt=""> `#0D7C59` | Emerald |
| 3 | yellow | <img src="palette/svg/swatch/nott-ansi-3.svg" width="14" height="14" alt=""> `#F6D768` | <img src="palette/svg/swatch/rokkr-ansi-3.svg" width="14" height="14" alt=""> `#F6D768` | <img src="palette/svg/swatch/dagr-ansi-3.svg" width="14" height="14" alt=""> `#8E6C0B` | Yellow |
| 4 | blue | <img src="palette/svg/swatch/nott-ansi-4.svg" width="14" height="14" alt=""> `#99C1FD` | <img src="palette/svg/swatch/rokkr-ansi-4.svg" width="14" height="14" alt=""> `#99C1FD` | <img src="palette/svg/swatch/dagr-ansi-4.svg" width="14" height="14" alt=""> `#3764CD` | Blue |
| 5 | magenta | <img src="palette/svg/swatch/nott-ansi-5.svg" width="14" height="14" alt=""> `#FD86A6` | <img src="palette/svg/swatch/rokkr-ansi-5.svg" width="14" height="14" alt=""> `#FD86A6` | <img src="palette/svg/swatch/dagr-ansi-5.svg" width="14" height="14" alt=""> `#BC1F4F` | Rose |
| 6 | cyan | <img src="palette/svg/swatch/nott-ansi-6.svg" width="14" height="14" alt=""> `#61EDED` | <img src="palette/svg/swatch/rokkr-ansi-6.svg" width="14" height="14" alt=""> `#61EDED` | <img src="palette/svg/swatch/dagr-ansi-6.svg" width="14" height="14" alt=""> `#137C96` | Cyan |
| 7 | white | <img src="palette/svg/swatch/nott-ansi-7.svg" width="14" height="14" alt=""> `#ECECF0` | <img src="palette/svg/swatch/rokkr-ansi-7.svg" width="14" height="14" alt=""> `#EEEEEE` | <img src="palette/svg/swatch/dagr-ansi-7.svg" width="14" height="14" alt=""> `#17171B` | Foreground |
| 8 | bright black | <img src="palette/svg/swatch/nott-ansi-8.svg" width="14" height="14" alt=""> `#828FA1` | <img src="palette/svg/swatch/rokkr-ansi-8.svg" width="14" height="14" alt=""> `#8F9CAE` | <img src="palette/svg/swatch/dagr-ansi-8.svg" width="14" height="14" alt=""> `#5B697B` | Comment |
| 9 | bright red | <img src="palette/svg/swatch/nott-ansi-9.svg" width="14" height="14" alt=""> `#FD9C7E` | <img src="palette/svg/swatch/rokkr-ansi-9.svg" width="14" height="14" alt=""> `#FD9C7E` | <img src="palette/svg/swatch/dagr-ansi-9.svg" width="14" height="14" alt=""> `#B73509` | Red, one step stronger |
| 10 | bright green | <img src="palette/svg/swatch/nott-ansi-10.svg" width="14" height="14" alt=""> `#7DF9BC` | <img src="palette/svg/swatch/rokkr-ansi-10.svg" width="14" height="14" alt=""> `#7DF9BC` | <img src="palette/svg/swatch/dagr-ansi-10.svg" width="14" height="14" alt=""> `#09684B` | Emerald, one step stronger |
| 11 | bright yellow | <img src="palette/svg/swatch/nott-ansi-11.svg" width="14" height="14" alt=""> `#FEEBA7` | <img src="palette/svg/swatch/rokkr-ansi-11.svg" width="14" height="14" alt=""> `#FEEBA7` | <img src="palette/svg/swatch/dagr-ansi-11.svg" width="14" height="14" alt=""> `#795C08` | Yellow, one step stronger |
| 12 | bright blue | <img src="palette/svg/swatch/nott-ansi-12.svg" width="14" height="14" alt=""> `#B6D3FE` | <img src="palette/svg/swatch/rokkr-ansi-12.svg" width="14" height="14" alt=""> `#B6D3FE` | <img src="palette/svg/swatch/dagr-ansi-12.svg" width="14" height="14" alt=""> `#2450BD` | Blue, one step stronger |
| 13 | bright magenta | <img src="palette/svg/swatch/nott-ansi-13.svg" width="14" height="14" alt=""> `#FDA5BA` | <img src="palette/svg/swatch/rokkr-ansi-13.svg" width="14" height="14" alt=""> `#FDA5BA` | <img src="palette/svg/swatch/dagr-ansi-13.svg" width="14" height="14" alt=""> `#A20A41` | Rose, one step stronger |
| 14 | bright cyan | <img src="palette/svg/swatch/nott-ansi-14.svg" width="14" height="14" alt=""> `#7DFEFE` | <img src="palette/svg/swatch/rokkr-ansi-14.svg" width="14" height="14" alt=""> `#7DFEFE` | <img src="palette/svg/swatch/dagr-ansi-14.svg" width="14" height="14" alt=""> `#0A6A80` | Cyan, one step stronger |
| 15 | bright white | <img src="palette/svg/swatch/nott-ansi-15.svg" width="14" height="14" alt=""> `#FFFFFF` | <img src="palette/svg/swatch/rokkr-ansi-15.svg" width="14" height="14" alt=""> `#FFFFFF` | <img src="palette/svg/swatch/dagr-ansi-15.svg" width="14" height="14" alt=""> `#000000` | Pure white on Nótt and Rökkr, pure black on Dagr |
<!-- /build:spec-ansi -->

## Interface colours

Nótt uses pure black for the frame and a near black for the editor. Rökkr takes the greys of the NOTT console, a `#242424` editor inside a `#181818` frame, with no tint. Dagr puts a white editor inside a pale grey frame.

<!-- build:spec-ui -->
| Colour | Nótt | Rökkr | Dagr | Usage |
| --- | --- | --- | --- | --- |
| Night | `#000000` | `#181818` | `#F3F3F6` | Title bar, sidebars, panels and the frame around the editor. |
| Base | `#151517` | `#242424` | `#FFFFFF` | Editor and terminal background. Every contrast figure in this spec is measured on it. |
| Raised | `#1E1E21` | `#2A2A2A` | `#F9F9FA` | Current line, hover, popovers, menus and widgets. |
| Line | `#2B2B2F` | `#363636` | `#DFDFE3` | Dividers and indent guides, where an app needs one. ANSI black. |
| Selection | `#37324E` | `#423C5D` | `#E0DBFC` | Selected text, search matches and other occurrences of the word under the caret. |
| Muted | `#686870` | `#747474` | `#888890` | Line numbers, whitespace markers and ignored files. Never for text that has to be read. |
<!-- /build:spec-ui -->

Separate areas with the step from Night to Base rather than with borders. Use Line only where an app draws a divider anyway, and never give an area both a fill and a border.

## Functional colours

These colours show state in the interface: diagnostics, test and build results, and files in source control. They are the status colours of the NOTT console, so the theme and the console use the same signals.

<!-- build:spec-functional -->
| Colour | Nótt | Rökkr | Dagr | Usage |
| --- | --- | --- | --- | --- |
| Success | `#7DD3A8` | `#7DD3A8` | `#3F8F6B` | Icons, dots and fills for passed checks, added files and healthy states. |
| Success&nbsp;text | `#7DD3A8` | `#7DD3A8` | `#2F7A57` | Words in a success state, such as a passed test. |
| Warning | `#F0C36A` | `#F0C36A` | `#A87F2E` | Icons, dots and fills for warnings, modified files and states that need a look. |
| Warning&nbsp;text | `#F0C36A` | `#F0C36A` | `#8A6820` | Words in a warning state, such as a warning in a build log. |
| Danger | `#FF8A8A` | `#FF8A8A` | `#C0504F` | Icons, dots, fills and wavy underlines for errors, failed checks and removed files. |
| Danger&nbsp;text | `#FF8A8A` | `#FF8A8A` | `#C0504F` | Words in an error state, such as an error message. |
| Focus | `#BABAC0` | `#C2C2C2` | `#4F4F55` | The keyboard focus ring. It is neutral on purpose: a coloured ring would read as a state. |
<!-- /build:spec-functional -->

Each status colour has a text version for words, such as a test result or an error message. On Nótt and Rökkr the two are the same. On Dagr, Success and Warning are too light for text on white, so their text versions are darker; Danger is dark enough to serve as both. Focus has the same value as Foreground 2.

## Syntax

The rules below use TextMate scopes, which most editors understand directly or map from. A port for an editor with its own token types (Tree-sitter captures, semantic tokens, JetBrains attributes) maps them to the same colours by what they cover.

The more specific scope wins, so `keyword.operator` is Foreground even though `keyword` is Rose, and `string.regexp` is Cyan even though `string` is Yellow. Punctuation has no rule of its own: quotes take the colour of their string, and brackets fall back to Foreground.

<!-- build:spec-syntax -->
| Covers | Colour | Style | Scopes |
| --- | --- | --- | --- |
| Comments and doc blocks | Comment | italic | `comment`, `punctuation.definition.comment` |
| Keywords, storage and control flow | Rose |  | `keyword`, `storage.type`, `storage.modifier`, `keyword.operator.new`, `keyword.operator.expression`, `keyword.operator.word` |
| Template braces such as `${ }` | Rose |  | `punctuation.definition.template-expression`, `punctuation.section.embedded` |
| Operators written as symbols | Foreground |  | `keyword.operator` |
| Variables and properties | Foreground |  | `variable`, `variable.other.property`, `support.variable.property`, `meta.definition.variable variable.other.constant` |
| Functions and methods | Emerald |  | `entity.name.function`, `support.function`, `variable.function` |
| Classes, types, interfaces and namespaces | Blue |  | `entity.name.type`, `entity.name.class`, `entity.other.inherited-class`, `entity.name.namespace` |
| Built-in types, classes and objects; CSS properties and JSON keys | Cyan |  | `support.type`, `support.class`, `support.variable`, `storage.type.primitive`, `storage.type.built-in` |
| Regular expressions | Cyan |  | `string.regexp`, `string.regexp keyword`, `string.regexp constant`, `string.regexp punctuation` |
| Escapes and format placeholders | Cyan |  | `constant.character.escape`, `constant.other.placeholder` |
| Tags | Cyan |  | `entity.name.tag` |
| Attributes | Cyan | italic | `entity.other.attribute-name` |
| Strings | Yellow |  | `string`, `string.quoted`, `string.template` |
| Numbers, booleans, null and units | Orange |  | `constant.numeric`, `constant.language`, `keyword.other.unit` |
| Parameters | Orange | italic | `variable.parameter` |
| this, self and super | Violet | italic | `variable.language`, `variable.parameter.function.language.special` |
| Named constants and enum members | Violet | italic | `variable.other.constant`, `variable.other.enummember`, `constant.other.caps` |
| Type parameters | Violet | italic | `entity.name.type.parameter`, `meta.type.parameters entity.name.type` |
| Invalid code | Red |  | `invalid`, `invalid.illegal` |
| Deprecated code | Red | strikethrough | `invalid.deprecated` |
| Inserted lines | Emerald |  | `markup.inserted` |
| Deleted lines | Red |  | `markup.deleted` |
| Changed lines | Yellow |  | `markup.changed` |
| Headings in prose | Rose | bold | `markup.heading`, `entity.name.section`, `punctuation.definition.heading` |
| List markers | Rose |  | `punctuation.definition.list` |
| Code inside prose | Yellow |  | `markup.inline.raw`, `markup.raw.block`, `markup.fenced_code` |
| Links | Blue | underline | `markup.underline.link`, `string.other.link` |
| Quotes | Comment | italic | `markup.quote` |
| Bold text | Foreground | bold | `markup.bold` |
| Italic text | Foreground | italic | `markup.italic` |
| Struck-through text | Foreground | strikethrough | `markup.strikethrough` |
<!-- /build:spec-syntax -->

Anything without a rule is Foreground.

Notes for ports:

- Operators written as symbols (`=`, `??`, `+`) stay in Foreground. Operators written as words (`new`, `typeof`, `instanceof`, `and`) are keywords and take Rose.
- Violet marks constants that a program names once and uses in many places: top-level constants and enum members. TypeScript marks every `const` as read-only, in its grammar (`variable.other.constant`) and in its semantic tokens (`variable.readonly`). Keep local `const` names in Foreground; in VS Code they are the `variable.readonly.local` tokens.
- Built-in functions such as `Math.abs` or `print` are functions first, so they take Emerald. Built-in types and objects such as `Math`, `Map` or `string` take Cyan; in VS Code they carry the `defaultLibrary` modifier.

## Styling

| Style | Where |
| --- | --- |
| Italic | Comments, parameters, `this` `self` `super`, named constants and enum members, type parameters, attributes, quotes and italic text in prose |
| Bold | Headings and bold text in prose. Nothing in code is bold. |
| Underline | Links |
| Wavy underline | Diagnostics, in the matching functional colour |
| Strikethrough | Deprecated code and struck-through text in prose |

If an app cannot draw italics, leave them out: the colour carries the role on its own. Do not swap italic for bold.

## Accessibility

Contrast is the WCAG 2 ratio, measured on each variant's base and rounded down to one decimal, so a value never looks better than it is. AAA means 7:1 or more, AA 4.5:1, AA large 3:1.

<!-- build:spec-contrast -->
| Colour | Nótt on base | Rökkr on base | Dagr on base |
| --- | --- | --- | --- |
| Rose | 7.9:1 AAA | 6.7:1 AA | 6.0:1 AA |
| Red | 7.1:1 AAA | 6.0:1 AA | 4.7:1 AA |
| Orange | 9.4:1 AAA | 8.0:1 AAA | 6.5:1 AA |
| Yellow | 12.8:1 AAA | 10.9:1 AAA | 4.8:1 AA |
| Emerald | 11.7:1 AAA | 9.9:1 AAA | 5.1:1 AA |
| Cyan | 12.8:1 AAA | 10.9:1 AAA | 4.8:1 AA |
| Blue | 9.9:1 AAA | 8.4:1 AAA | 5.4:1 AA |
| Violet | 7.0:1 AAA | 6.0:1 AA | 6.6:1 AA |
| Comment | 5.5:1 AA | 5.5:1 AA | 5.5:1 AA |
| Foreground | 15.4:1 AAA | 13.3:1 AAA | 17.8:1 AAA |
| Foreground 2 | 9.4:1 AAA | 8.7:1 AAA | 8.1:1 AAA |
| Muted | 3.3:1 AA large | 3.3:1 AA large | 3.5:1 AA large |
| Core | 4.9:1 AA | 4.2:1 AA large | 3.6:1 AA large |
| Core fill | 3.9:1 AA large | 3.3:1 AA large | 4.6:1 AA |
| Success | 10.2:1 AAA | 8.6:1 AAA | 3.9:1 AA large |
| Success text | 10.2:1 AAA | 8.6:1 AAA | 5.1:1 AA |
| Warning | 11.0:1 AAA | 9.4:1 AAA | 3.6:1 AA large |
| Warning text | 11.0:1 AAA | 9.4:1 AAA | 5.1:1 AA |
| Danger | 8.0:1 AAA | 6.8:1 AA | 4.6:1 AA |
| Danger text | 8.0:1 AAA | 6.8:1 AA | 4.6:1 AA |
| Focus | 9.4:1 AAA | 8.7:1 AAA | 8.1:1 AAA |
| White label on Core fill | 4.6:1 AA | 4.6:1 AA | 4.6:1 AA |
<!-- /build:spec-contrast -->

For colour blindness, the build simulates each accent with the model of Machado, Oliveira and Fernandes (2009) at full severity, then measures the distance between the two closest accents in OKLab, multiplied by 100. A distance of about 2 is the smallest difference most people notice. Rökkr has Nótt's accents, so its figures are Nótt's. Dagr has less room because dark colours on white sit closer together.

<!-- build:spec-vision -->
| Vision | Nótt | Rökkr | Dagr |
| --- | --- | --- | --- |
| Typical vision | 8.4 (Emerald and Cyan) | 8.4 (Emerald and Cyan) | 9.2 (Orange and Yellow) |
| Deuteranopia | 6.7 (Red and Orange) | 6.7 (Red and Orange) | 3.1 (Rose and Emerald) |
| Protanopia | 8.0 (Yellow and Emerald) | 8.0 (Yellow and Emerald) | 4.1 (Red and Orange) |
| Tritanopia | 4.6 (Emerald and Cyan) | 4.6 (Emerald and Cyan) | 3.2 (Cyan and Blue) |
<!-- /build:spec-vision -->

The build stops if any of these fail:

<!-- build:spec-rules -->
- Every accent reaches 7:1 on the base of Nótt and 4.5:1 on the bases of Rökkr and Dagr.
- Comments reach 4.5:1 on the base in every variant.
- Foreground reaches 7:1 on the base, on the current line and on the selection.
- The text versions of Success, Warning and Danger reach 4.5:1 on the base in every variant.
- A white label reaches 4.5:1 on Core fill.
- Core, Core fill, the functional colours and the focus ring reach 3:1 on night, base and raised, the minimum for parts of an interface that are not text.
- ANSI slots 0 to 8 equal the palette colours they stand for, and each bright slot is lighter than its normal slot on a dark variant and darker on a light one.
- ANSI slots 1 to 15 reach 4.5:1 on the base in every variant. Slot 0 is Line and stays near the ground.
- No TextMate scope appears in two syntax rules.
- Every repository in `release/repos.json` has a unique slug, a description that starts with NOTT theme, the theme page as its homepage, and valid GitHub topics.
<!-- /build:spec-rules -->

## Test file

Check every port, and take every screenshot, with [`samples/watch.ts`](samples/watch.ts):

<!-- build:spec-sample -->
```ts
// Price Radar: flag an offer that moved past the cap
import { notify, type Offer } from "./radar";

const PRICE_CAP = 0.15;
const GTIN = /^\d{8,14}$/;

export class Watch<T extends Offer> {
  private seen = new Map<string, number>();

  async check(offer: T): Promise<boolean> {
    if (!GTIN.test(offer.gtin)) throw new TypeError(`bad GTIN ${offer.gtin}`);
    const last = this.seen.get(offer.gtin) ?? offer.price;
    const drift = (offer.price - last) / last;
    if (Math.abs(drift) < PRICE_CAP) return false;
    this.seen.set(offer.gtin, offer.price);
    await notify(`${offer.gtin} moved ${drift.toFixed(2)}`);
    return true;
  }
}
```
<!-- /build:spec-sample -->

With the port installed, these tokens should take these colours:

| Colour | Tokens |
| --- | --- |
| Comment, italic | the first line |
| Rose | `import`, `type`, `from`, `const`, `export`, `class`, `extends`, `private`, `new`, `async`, `if`, `throw`, `return`, `await`, and the `${` `}` braces |
| Emerald | `check`, `test`, `get`, `abs`, `set`, `notify`, `toFixed` |
| Blue | `Offer`, `Watch` |
| Cyan | `Promise`, `string`, `number`, `boolean`, the regular expression |
| Yellow | `"./radar"` and the text of both template strings |
| Orange | `0.15`, `2`, `false`, `true` |
| Orange, italic | `offer` in the parameter list |
| Violet, italic | `this`, `T` in `<T extends Offer>`, `PRICE_CAP` and `GTIN` where they are used |
| Foreground | `last`, `drift`, `seen`, `price`, `gtin`, operators and punctuation |

`Map`, `Math` and `TypeError` are built-ins too. Editors that know the standard library, such as VS Code with semantic highlighting, show them in Cyan; with the grammar alone they appear as types or plain names.

## Making a port

A port is a repository named `nott-theme/<app>`, with a README built from [`template/README.md`](template/README.md). [CONTRIBUTING.md](CONTRIBUTING.md) has the checklist.

Name the variants **NOTT Nótt**, **NOTT Rökkr** and **NOTT Dagr**. Where an app cannot show the accents, use NOTT Nott and NOTT Rokkr. File names use the keys from the palette: `nott`, `rokkr` and `dagr`.

Map the interface like this:

| Part of the app | Colour |
| --- | --- |
| Editor and terminal background | Base |
| Title bar, sidebars, panels, status bar, tab strip | Night |
| Active tab | Base, with Foreground text |
| Inactive tab | Night, with Foreground 2 text |
| Current line | Raised |
| Hover, menus, popovers, suggestion lists | Raised |
| Selection and search matches | Selection |
| Line numbers | Muted, and Foreground 2 for the current line |
| Indent guides and dividers | Line |
| Caret and terminal cursor | Core |
| Text under a block cursor | Base |
| Primary button, filled badge with text | Core fill with a white label |
| Errors, warnings | Danger, Warning |
| Words in those states | Danger text, Warning text, Success text |
| Added, modified, removed, ignored files | Success, Warning, Danger, Muted |
| Keyboard focus | Focus |

For a terminal, set the background to Base, the foreground to Foreground, the cursor to Core, the selection to Selection and all 16 ANSI slots. Do not let the terminal brighten bold text: bold uses the same colour as normal text.

Use only colours from the palette. Where an app needs transparency, such as diff backgrounds or a highlight over a selection, use a palette colour with alpha. Accents are for code and terminal output; the interface uses the neutrals, Core, Core fill and the functional colours.

## Ports

Each port has its own repository under [github.com/nott-theme](https://github.com/nott-theme).

<!-- build:spec-ports -->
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
<!-- /build:spec-ports -->
