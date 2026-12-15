---
type: Metric
title: YAML Norway
description: unquoted numbers and booleans.
x-acme-version: 0.30
x-acme-country: NO
x-acme-public: on
---

`0.30` becomes the float 0.3. With a YAML 1.1 parser (PyYAML, many JS libs)
`NO` and `on` become booleans. Quote them.
