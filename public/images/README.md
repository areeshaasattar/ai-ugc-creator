# Image assets

Drop the final images into this folder using the **exact file names** below.
They are detected automatically at build time (see `src/lib/assets.ts`): when a
file exists it renders through `next/image`; a missing file falls back to the
built-in placeholder artwork (or is omitted for optional backgrounds). Rebuild
or redeploy after adding files.

| File | Container ratio | Recommended export | Suggested content |
| --- | --- | --- | --- |
| `hero-background.webp` | 16:9 wide | 2400 × 1350 | Creator photo on the right ~65% of the frame, warm studio light, dark/empty left side for the headline. Shown full-bleed behind the copy at ≥960px and as a 16:10 panel below the copy on phones/tablets (`object-position: 58% 35%` / `62% 35%`). |
| `hero-video.mp4` | 16:9 wide | 1920 × 1080 (H.264 + AAC) | Hero commercial played inline when the play icon is clicked: it cross-fades over `hero-background.webp` with the same `object-cover` crop, so keep the subject right of centre. Referenced by `hero.videoUrl` in `src/config/site.ts`; keep the filename in sync. |
| `sample-skincare.webp` | roughly square (cards render at 1.06:1 from 640px, 4:5 below) | 1000 × 1000 | Skincare concept still / video frame |
| `sample-fragrance.webp` | same | 1000 × 1000 | Fragrance concept still / video frame |
| `sample-wellness.webp` | same | 1000 × 1000 | Wellness concept still / video frame |
| `sample-food.webp` | same | 1000 × 1000 | Food & beverage concept still / video frame |
| `sample-fashion.webp` | same | 1000 × 1000 | Fashion concept still / video frame |
| `services-phone.webp` | 1.1:1 (landscape) | 1344 × 756 or larger | Smartphone mockup showing an AI UGC creator video; subject centred, dark edges so the feather gradients blend into the ink background |
| `cta-background.webp` | 16:9 ultra-wide banner | 2604 × 384 or wider | Champagne silk / warm fabric. The left ~50% sits under a dark gradient for the heading, so keep the brightest silk folds on the right. |
| `testimonial-avatar-1.webp` | 1:1 square | 400 × 400 | Sarah Mitchell (Client Love card 1) |
| `testimonial-avatar-2.webp` | 1:1 square | 400 × 400 | James Carter (Client Love card 2) |
| `testimonial-avatar-3.webp` | 1:1 square | 400 × 400 | Emma Wilson (Client Love card 3) |
| `hero-creator.webp` | — (optional, unused by current layout) | — | Legacy hook; the hero now uses `hero-background.webp`. |
| `creator-avatar.webp` | 1:1 square (optional, legacy) | 400 × 400 | Only referenced by the unrendered `CreativeApproach` component. |

Tips

- Keep every image `.webp` (compress to roughly 80% quality; aim for < 250 KB each).
- Portfolio cards use `object-cover` with the category label overlaid bottom-left —
  keep important subject detail out of the bottom ~15% of the crop.
- Do not hotlink external images — every path is local and lives in
  `src/config/site.ts`.
- The hero backdrop is rendered with `quality={90}`; `next.config.ts` only allows
  `[75, 85, 90]`.
- Portfolio videos are separate: add a direct `videoUrl` (MP4 / WebM) to the matching
  item in `src/config/portfolio.ts`.
- The hero video loads with `preload="metadata"` and never autoplays; it starts muted on
  click. Keep the file local (no hotlinking) and reasonably small (~6–7 MB works well).
