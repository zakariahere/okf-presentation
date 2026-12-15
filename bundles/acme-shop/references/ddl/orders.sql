CREATE TABLE orders (
  order_id    UUID PRIMARY KEY,
  customer_id UUID NOT NULL REFERENCES customers(customer_id),
  total_eur   NUMERIC(12,2) NOT NULL,
  placed_at   TIMESTAMPTZ NOT NULL
);
