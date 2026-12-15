---
type: Metric
title: Margin (old)
description: Deprecated, points to its replacement with a bare path.
status: deprecated
superseded_by: cross/margin-new.md
---

In v0.2 people wrote bare paths from the bundle root. In v0.3 a bare path
resolves from **this file's directory**, so this points to
`cross/cross/margin-new.md`, which does not exist. Because this bundle declares
`okf_version: "0.3"`, no root fallback applies.
