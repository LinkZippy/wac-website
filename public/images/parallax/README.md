# Hero parallax cards

Six photos fill the 15 card slots on a 6-cycle. Since 5 (the row length) and 6
are coprime, no photo lands next to itself in a row or repeats within a column.
All files are EXIF-rotated, capped at 1400px on the long edge, JPEG q80.

| File | Shot |
|---|---|
| `meeting-room.jpg` | Full room, "Turn and Talk" slide on screen |
| `discussion.jpg` | Two members at the table, Dickey posters behind |
| `dickey-center.jpg` | Five members beside the Dickey Center banner |
| `team-logo.jpg` | Four members in front of the WAC logo on screen |
| `group-map.jpg` | Seven members in front of the world map (portrait) |
| `conference.jpg` | Four members in formalwear, conference selfie |

To add more, drop files here, extend the `PHOTO` map in
`components/sections/HeroSection.tsx`, and reference them from
`PARALLAX_ITEMS`. Cards render at 480×384 with `object-cover object-center`, so
landscape shots crop most predictably.
