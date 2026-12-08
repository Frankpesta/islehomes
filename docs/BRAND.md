# Brand assets

Every logo file is generated from the client's logo, `public/brand/main-logo.jpeg` (full logo on white,
1024×1024). To change the logo, replace that file and run:

```bash
pnpm brand      # scripts/brand.mjs
pnpm og:photos  # not needed for the logo; share cards read the mark directly
```

`scripts/brand.mjs` strips the white background (each pixel is read as a blend of white and the nearest
logo ink, so edges stay clean and fills stay solid) and writes:

| File | Used by | Notes |
| --- | --- | --- |
| `public/brand/isle-homes-logo-reverse.png` | Preloader (loading screen) | Full logo; navy and light blue turned to paper `#f5f3ef` so it reads on lagoon. |
| `public/brand/isle-homes-mark-reverse.png` | Nav, page-transition curtain, Open Graph share cards | House + waves only, reverse colours. |
| `public/brand/isle-homes-logo-full.png` | Light backgrounds (emails, print, partners) | Full logo, original colours, transparent. |
| `public/brand/isle-homes-mark.png` | Source for the icons | House + waves, original colours, transparent. |
| `public/brand/isle-homes-logo.png` | Organization / LodgingBusiness structured data, web manifest | 512×512, full logo on white. |
| `app/icon.png`, `app/favicon.ico` | Browser tab | Mark on a white rounded tile (reads on light and dark tabs). |
| `app/apple-icon.png` | iOS home screen | 180×180, mark on white. |

The script has the logo's layout hard-coded: the mark's crop box (`MARK`) and the three inks (`INKS`).
Update those if the new logo is laid out differently. Paths and sizes live in `brand` in
`content/site.ts`.

Brand inks: red `#EE262C`, navy `#1C3A66`, light blue `#8AA6BB`.
