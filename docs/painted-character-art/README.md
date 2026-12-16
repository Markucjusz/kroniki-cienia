# Kroniki Cienia — Painted Character Art

This branch is a staging area for the painted character-art replacement set.
Nothing from this branch is merged into `main` until the complete asset set is finished and explicitly approved by the user.

## Visual direction
- Match the accepted painted reference: Warrior — Ashen Guardian.
- Preserve the dark-fantasy palette, detailed painterly rendering, and readable silhouettes.
- Every class has male and female visual variants.
- Create separate face portraits for every variant.
- Production assets must have a genuine transparent alpha channel (not a checkerboard or painted background).

## Required asset checklist

| Class | Variant | Full-body illustration | Face portrait | Status |
|---|---|---|---|---|
| Warrior — Ashen Guardian | Male | Existing generated PNG, RGBA verified | Existing generated PNG, RGBA verified | Ready for staging |
| Warrior — Ashen Guardian | Female | Existing generated PNG, RGBA verified | Existing generated PNG, RGBA verified | Ready for staging |
| Mage | Male | First attempt rejected: RGB / no alpha | Pending | Needs regeneration |
| Mage | Female | Generated PNG, RGBA verified | Pending | Full-body ready; portrait pending |
| Shadow Hunter | Male | Pending | Pending | Not started |
| Shadow Hunter | Female | Pending | Pending | Not started |

## Production validation
For each asset, verify:
1. PNG format and RGBA mode.
2. Alpha channel contains transparent pixels and the outer background is actually transparent.
3. No checkerboard, solid backdrop, halo, or unwanted edge artifacts.
4. Full figure and equipment remain inside the canvas.
5. Face portrait is a deliberate crop of the matching full-body character.
6. Visual consistency with the accepted Warrior — Ashen Guardian reference.

## Integration constraints
- This is an asset-only staging effort.
- Do not change game mechanics, story, save format, localStorage keys, or save compatibility.
- Do not replace existing in-game assets until the complete set has been reviewed.
- Do not merge any pull request without the user's explicit approval.

## Current staging note
The generated files are present in the working conversation environment, but binary image upload to this repository has not yet been completed. Do not mark an asset as committed until its actual file is present on this branch and verified from GitHub.
