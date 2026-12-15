---
type: Attested Computation
title: Income statement (all in one)
description: Anti-pattern, three computations in one concept.
runtime: postgres
x-revenue-sql: SELECT SUM(total_eur) FROM orders
x-profit-sql: SELECT SUM(total_eur - cogs) FROM orders
x-margin-sql: SELECT 1
---

One `verified`, one `stale_after` and one `attester` cannot describe three
numbers. If profit goes stale, revenue looks stale too. Split into three
Attested Computation concepts and link them from one narrative Metric.
There is also no `attester`, so nothing here can be shown as attested.
