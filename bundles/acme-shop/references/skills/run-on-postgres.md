---
type: Runbook
title: Run on Postgres
description: How to run a sanctioned computation against shop-db.
---

1. Load the SQL from the Attested Computation. Do not edit it.
2. Bind parameters as positional parameters (`$1`), never by string formatting.
3. Run it read-only and return the receipt: `query_id`, `executed_sql`, `result`.
