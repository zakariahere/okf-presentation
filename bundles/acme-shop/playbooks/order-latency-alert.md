---
type: Playbook
title: Order latency alert
description: Steps to triage a slow order API.
tags: [oncall, incident]
status: draft
generated: { by: "claude-code/claude-opus-5-5", at: "2026-12-10T12:00:00Z" }
---

# Trigger

p99 latency of [create order](/apis/create-order.md) above 800 ms for 10 min.

# Steps

1. Check connection-pool saturation on shop-db.
2. Check the circuit breaker on the payment client.
3. If the breaker is open, check the payment-provider status page.
