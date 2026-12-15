---
type: Metric
title: Revenue
description: Recognized revenue, year to date.
tags: [finance, revenue]
status: stable
generated: { by: "claude-code/claude-opus-5-5", at: "2026-12-14T08:00:00Z" }
verified:
  - { by: "human:alice", at: "2026-11-20T09:00:00Z" }
sources:
  - id: rev-policy
    resource: ../policies/revenue-recognition.md
    title: Revenue recognition policy
---

Revenue sums `total_eur` of [orders](../tables/orders.md) that are recognized
per the policy,[^rev-policy] excluding VAT. The number itself must come from
[the revenue computation](../computations/revenue-ytd.md), never from ad-hoc SQL.

> Demo scenario (trust downgrade): Alice verified this on 2026-11-20, but an
> agent rewrote it on 2026-12-14. Her verification is older than
> `generated.at`, so it is not current. Tier = **unverified**, even though a
> human name is in the file.

[^rev-policy]: Revenue recognition policy
