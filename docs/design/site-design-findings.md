# Public site design findings

## Landing skeleton (#18) — 14 December 2026

- Reference: [prototype V3](https://montreal-kohl.vercel.app/v3/), checked against [design commit `e1706bd`](https://github.com/dobzha/montreal/tree/e1706bd3467d4728bc6e355e38dd66a3da1770cc/prototype/v3). The deployed `index.html`, `style.css` and `site.js` match the files at that commit. The prototype has no design-system catalogue.
- The fourteen anchors, their order and the numbered sections match the issue snapshot. The prototype has one H1 in the hero and thirteen H2s. The issue also calls for an H2 in every section. The prototype's news section has a numbered label and a slider, while the skeleton's acceptance criterion calls for the heading alone.
- The HTML contains 230 `data-en` occurrences, 182 of them inside the fourteen sections. The prototype notes list 233 for the earlier copy pass. The 14 December updates cover the About, Location, Apartments and Parking copy. Flag the map and parking scheme captions, placeholder notes, English map labels and English copyright for client review.
- The prototype reveals non-hero H2s once when their top reaches 88% of the viewport (1100 ms, `expo.out`). Labels use a separate entrance at 90% (900 ms, `power3.out`). The issue specifies one observer for the skeleton, with headings rising behind a mask and paragraphs and tiles fading in. Public motion tokens belong to [#16](https://github.com/MontrealHouse/MontrealHouse/issues/16).
- The Location and Contacts links in V3 both redirect to the Google Maps pin for 81 Antonovycha Street. The page copy and the map labels give 83 Antonovycha Street. The skeleton displays the Location action disabled until the destination is confirmed. [Prototype map link](https://goo.gl/maps/xh7qBLX3bcuVZv1e8)
