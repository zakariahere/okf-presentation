---
type: Note
title: Footnote label is a key
description: Positional footnotes break attribution.
sources:
  - id: wiki
    resource: https://wiki.acme.example/margin
  - id: dash
    resource: https://bi.acme.example/margin
---

Margin excludes shipping.[^1]

[^1]: The wiki

The label `1` matches no `sources[].id`. An agent that reorders `sources`
would silently move the attribution. Use `[^wiki]`.
