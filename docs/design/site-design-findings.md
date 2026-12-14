# Public site design findings

## Landing skeleton (#18) — 14 December 2026

- Reference: [prototype V3](https://montreal-kohl.vercel.app/v3/), checked against [design commit `e1706bd`](https://github.com/dobzha/montreal/tree/e1706bd3467d4728bc6e355e38dd66a3da1770cc/prototype/v3). The deployed `index.html`, `style.css` and `site.js` match the files at that commit. The prototype has no design-system catalogue.
- The fourteen anchors, their order and the numbered sections match the issue snapshot. The prototype has one H1 in the hero and thirteen H2s. The issue also calls for an H2 in every section. The prototype's news section has a numbered label and a slider, while the skeleton's acceptance criterion calls for the heading alone.
- The HTML contains 230 `data-en` occurrences, 182 of them inside the fourteen sections. The prototype notes list 233 for the earlier copy pass. The 14 December updates cover the About, Location, Apartments and Parking copy. Flag the map and parking scheme captions, placeholder notes, English map labels and English copyright for client review.
- The prototype reveals non-hero H2s once when their top reaches 88% of the viewport (1100 ms, `expo.out`). Labels use a separate entrance at 90% (900 ms, `power3.out`). The issue specifies one observer for the skeleton, with headings rising behind a mask and paragraphs and tiles fading in. Public motion tokens belong to [#16](https://github.com/MontrealHouse/MontrealHouse/issues/16).
- The Location and Contacts links in V3 both redirect to the Google Maps pin for 81 Antonovycha Street. The page copy and the map labels give 83 Antonovycha Street. The skeleton displays the Location action disabled until the destination is confirmed. [Prototype map link](https://goo.gl/maps/xh7qBLX3bcuVZv1e8)
- The apartment layouts in V3 leave floor and status empty. Their placeholder tooltips have Ukrainian text with no English equivalent in the prototype. The English messages translate those two notes for client review.
- The news skeleton renders the localized H2. Its messages retain the block number, label and slider controls for [#37](https://github.com/MontrealHouse/MontrealHouse/issues/37). The five prototype articles account for 15 of the 182 `data-en` occurrences in the fourteen sections. Their titles, dates and tags belong to the news migration and publication work.

### Skeleton verification — 15 December 2026

- The message files cover 167 interface and copy occurrences from `data-en` across the fourteen sections, all 29 image alternatives from `data-alt-en`, and all 15 accessible labels from `data-label-en`. They also carry the skip link and footer copyright. The English copyright, map and parking-scheme captions, and placeholder notes remain on the client review list.
- Chrome rendered all fourteen anchors in order and scrolled to `#parking` on both locale routes at 375, 768 and 1440 px without horizontal overflow. The page also displayed the content with JavaScript disabled, with reduced motion, and without `IntersectionObserver`.
- The shared reveal used a temporary entry-duration value during browser verification. It revealed offscreen blocks once and restored their static state when reduced motion was enabled. The checked-in styles take their duration from `--transition-duration-enter`. The animation remains dormant until an approved token provides that value.
