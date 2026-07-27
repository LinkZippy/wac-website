# Image assets

| File | Used by | Status |
|---|---|---|
| `wac-logo.png` | Navbar + Hero | in place (984×1200, transparent) |
| `meeting-photo.jpg` | Who We Are background | in place (2000×1500) |
| `mercy-corps-logo.png` | Past Work tile 1 | in place (578×600) |
| `datt-logo.png` | Past Work tile 2 | in place (600×517) |
| `parallax/` | Hero parallax cards | 6 photos — see that folder's README |
| `board/` | Meet the Board | still placeholders (9 needed) |

Partner logos are whitespace-trimmed and flattened onto white so they sit
cleanly on the white project cards. Both render at `h-14 w-auto`
(`object-contain object-left`) and fall back to a labeled placeholder box if
the file is missing.

Board photos are the only outstanding asset: 9 square images, ≥400×400.
