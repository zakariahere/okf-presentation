---
type: Attested Computation
title: Not attested
description: no attester.
runtime: postgres
---

# Computation

```sql
SELECT 42
```

Has `runtime`, no `attester`: a consumer MUST NOT call a value attested.
