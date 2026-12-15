---
type: Postgres Table
title: Orders
description: One row per completed customer order.
resource: postgres://shop-db.acme.example/shop/public/orders
tags: [sales, orders]
status: stable
generated: { by: "claude-code/claude-opus-5-5", at: "2026-11-02T10:00:00Z" }
verified:
  - { by: "human:bob", at: "2026-11-03T09:00:00Z" }
stale_after: "2027-06-30"
sources:
  - id: ddl
    resource: ../references/ddl/orders.sql
    title: orders DDL
    author: "team:order-service"
    last_modified: "2026-10-30T00:00:00Z"
x-acme-owner: "team:order-service"
---

The `orders` table holds one row per completed order.[^ddl] Cancelled orders
never land here. Each row belongs to one [customer](customers.md).

# Schema

| Column        | Type        | Description                                  |
|---------------|-------------|----------------------------------------------|
| `order_id`    | UUID        | Primary key.                                 |
| `customer_id` | UUID        | Foreign key into [customers](customers.md).  |
| `total_eur`   | NUMERIC     | Order total in euros, VAT included.          |
| `placed_at`   | TIMESTAMPTZ | When the customer submitted the order.       |

# Joins

Joined with [customers](./customers.md) on `customer_id`.
Written by the [create order endpoint](/apis/create-order.md).

[^ddl]: orders DDL
