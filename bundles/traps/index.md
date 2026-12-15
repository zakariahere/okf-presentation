---
okf_version: "0.3"
title: OKF traps
description: A bundle that breaks OKF rules on purpose, one trap per file. Use it to practise spotting mistakes, never as real knowledge.
---

# Trust traps

* [Trust downgrade](trust/downgrade.md) - Human name in the file, but unverified.
* [Team is not a human](trust/team-verified.md) - team actor gives machine-confirmed only.

# Cross-concept traps

* [Bare path resolves from the file](cross/margin-old.md) - v0.3 breaking change.
* [Wikilinks are not links](cross/wikilinks.md) - No edge in the graph.
* [Links are not parent/child](cross/links-not-hierarchy.md) - Only folders make hierarchy.
* [Footnote label is a key](cross/footnote-position.md) - Positional footnotes break attribution.
* [Escaping the bundle](cross/escape.md) - Paths outside the root are external.
* [Case sensitivity](cross/case.md) - Works on Windows, breaks on Linux.
* [One frontmatter, three computations](cross/kitchen-sink-computation.md) - Anti-pattern.

# Shape traps

* [Shape traps](shape/) - YAML and value-shape surprises.
