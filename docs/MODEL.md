# Exact geometric bearing model

Each mark is seven half-open integer intervals [a,b) at unit-height rows. The authored arrays are frozen; the renderer does not mutate them. Select each mark independently, including two identical marks. The right origin shifts by integer offset o between three and twelve. Its interval becomes [c+o,d+o). The left remains [a,b).

Signed clearance g=c+o−b measures the ordered adjacent edges; positive values are space, zero is contact, negative is ordered-edge crossing. Actual intersection width is max(0,min(b,d+o)−max(a,c+o)). Summing widths for seven unit-height strips gives overlap area in abstract square units. Minimum clearance is the smallest g. A row meets the target t if g≥t. To satisfy all rows choose o=max(3,max over rows of b−c+t). The bounded mark definitions and target 0…4 make every recommendation at most twelve. The independent test oracle explicitly enumerates candidate shifts rather than reusing this formula.

## State contract

Draft inputs are not applied measurements. The live draft recommendation and draft offset label are updated on input; Use draft minimum changes the draft offset only. Apply normalizes values, skips exact no-ops and stores a previous immutable configuration. History is capped at 32. Undo restores selections, offset and target as well as the drawn proof. Reset clears history and restores the opening Crown/Gate configuration and row inspector. The inspector selects an already-applied row, so inspecting does not count as editing.

Each visual interval is drawn as an SVG rectangle with x=16+22×start, width=22×span. The rendered y-band starts at 8+24×row, height=18. The vertical gutter is part of the visual grammar, not a claim of metric vertical scaling. Overlap rectangles use the intersection interval exactly. This is intentionally a geometric specimen, not actual typographic spacing advice.
