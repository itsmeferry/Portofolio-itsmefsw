# itsmefsw Adaptive Icon Pack v2

This folder contains the official launcher icon package for the **itsmefsw** personal brand.

## Download

- [Adaptive Icon Pack v2 (ZIP)](./Portofolio-itsmefsw-Adaptive-Icon-Pack-v2.zip)
- [Original full launcher SVG](../../../public/assets/brand/ic_launcher_full.svg)

## Package structure

The ZIP contains 68 entries grouped by intended use:

| Folder | Contents |
| --- | --- |
| `android-res/` | Android launcher PNGs at mdpi, hdpi, xhdpi, xxhdpi, and xxxhdpi densities; adaptive icon XML/vector resources; monochrome resources and background values. |
| `material-you-previews/` | Visual previews for the Material You themes and verification. |
| `vectors/` | Scalable SVG source for launcher background, foreground, full-color, and monochrome artwork. |
| `store-and-web/` | Apple touch icon, browser favicons, Play Store icon, and PWA icons. |
| `custom-launcher-pack/` | 512 px round, squircle, monochrome, and Material You theme variants for custom launchers. |
| `master/` | High-resolution 1024 px source/export assets. |

The archive also includes `README_INTEGRASI.md` with integration notes.

## Wave color direction

For the Wave direction used by this portfolio, the **Ocean** Material You variants are the closest named palette family in this pack:

- `itsmefsw_theme_material_you_ocean_light_512.png`
- `itsmefsw_theme_material_you_ocean_dark_512.png`

Choose the light or dark variant according to the launcher surface and contrast required. The portfolio banner retains the original full launcher artwork from the pack's SVG source; its artwork, geometry, and original colors are not redrawn or recolored.

## Usage notes

- Keep Android density-specific files in their matching `mipmap-*` folders.
- Keep adaptive foreground, background, and monochrome resources separate; do not flatten them into one image when configuring an Android adaptive icon.
- Use the supplied SVGs when a scalable source is preferred.
- Use the 512 px variants for supported custom launcher applications.
- Preserve the original brand artwork and check the included preview before publishing a derivative composition.
