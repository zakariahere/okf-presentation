---
type: API Endpoint
title: Create order
description: POST endpoint that places an order.
resource: https://api.acme.example/v1/orders
tags: [api, orders]
generated: { by: "claude-code/claude-opus-5-5", at: "2026-11-05T08:00:00Z" }
verified: { by: "process:contract-tests", at: "2026-12-13T02:00:00Z" }
sources:
  - id: openapi
    resource: /references/openapi/orders.yaml
    title: Order service OpenAPI spec
    author: "team:order-service"
---

`POST /v1/orders` validates the basket, charges the card, and inserts one row
into [orders](../tables/orders.md).[^openapi] OKF does not replace the OpenAPI
spec: it **refers** to it.

Verified by a nightly contract-test process, so a consumer reports it as
**machine-confirmed**, not human-reviewed.

[^openapi]: Order service OpenAPI spec
