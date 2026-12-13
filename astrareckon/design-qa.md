# AstraReckon homepage review

Reviewed on 13 December 2026 in Chrome against the annotated homepage screenshot. The four marked cards were the redesign target. The brand, navigation, headline and interactive globe were retained.

## Visual comparison

The reference captures and final renders below are in the local QA folder `%TEMP%\astrareckon-hero-qa\`. They show the top of `/` with menus closed. Each pair uses the same viewport at one image pixel per CSS pixel, without rescaling.

| Viewport and PNG size | Before | After |
| --- | --- | --- |
| 1536 × 735 | `before.png` | `desktop.png` |
| 390 × 844 | `before-mobile.png` | `mobile.png` |

The desktop comparison shows the same header and two-column structure. The globe now has five linked blue and gold icons around its edge. Social Media Marketing occupies the top position. On the phone, all five labels fit in the initial 390 × 844 view. Previously only the start of the first row of cards was visible.

## Findings and fixes

| Earlier observation | Change | Verification |
| --- | --- | --- |
| The circular line crossed the two side labels in the first pass. | The line fades behind the text. | The labels are clear in `desktop.png` and `iphone.png`. |
| The fixed-height panels clipped service links at tablet widths in `panel945.png`. | The selected service now has a flexible preview, opening inline on phones. | All seven selections exposed the correct detail link. See `selected.png` and `selected-mobile.png`. |
| At 320 px the footer overflowed and the two main actions wrapped. The header logo also compressed near the tablet breakpoint. | Reflowed the footer, tightened button spacing and preserved the logo aspect ratio. | See `footer320.png`, `sweep320.png` and `sweep1025.png`. The final width checks from 320 to 1920 px found no horizontal overflow. |

## Interaction checks

Tested globe dragging, the five hero link targets, desktop and mobile menus, keyboard selection, the Solutions link and the demo dialog. Following Social Media Marketing from the hero, menu and service preview reached `/services/#social-media-marketing`. The enquiry form included the selected service. No live form submission was made.

Chrome reported no console or page errors during the final run. ESLint, the production build and the Git whitespace check passed. Mobile checks used Chrome device emulation.

final result: passed
