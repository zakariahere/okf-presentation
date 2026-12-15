---
type: Attested Computation
title: Revenue, year to date
description: Sanctioned SQL for recognized revenue.
tags: [finance, revenue]
status: stable
runtime: postgres
parameters:
  - { name: year, type: integer, required: true }
executor:
  resource: /references/skills/run-on-postgres.md
  receipt: [query_id, executed_sql, result]
attester:
  resource: /references/attesters/sql_equality.py
generated: { by: "human:alice", at: "2026-11-02T10:00:00Z" }
verified: { by: "human:bob", at: "2026-11-02T11:00:00Z" }
stale_after: "2027-01-31"
sources:
  - id: rev-policy
    resource: /policies/revenue-recognition.md
    title: Revenue recognition policy
---

# Computation

```sql
SELECT SUM(total_eur) / 1.2 AS revenue_eur
FROM orders
WHERE EXTRACT(YEAR FROM placed_at) = $1
```

Revenue excludes VAT.[^rev-policy] The agent may only supply `year`.
It must never edit this SQL.

[^rev-policy]: Revenue recognition policy
