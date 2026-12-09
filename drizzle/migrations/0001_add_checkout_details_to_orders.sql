ALTER TABLE public.orders
  ADD COLUMN customer_name text,
  ADD COLUMN phone text,
  ADD COLUMN fulfilment text CHECK (fulfilment IN ('delivery', 'pickup')),
  ADD COLUMN destination jsonb,
  ADD COLUMN payment_method text CHECK (payment_method IN ('momo', 'card', 'bank', 'cod')),
  ADD COLUMN payment_details jsonb,
  ADD COLUMN payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'refunded')),
  ADD COLUMN items jsonb,
  ADD COLUMN promo text,
  ADD COLUMN subtotal numeric(10,2) CHECK (subtotal >= 0),
  ADD COLUMN discount numeric(10,2) CHECK (discount >= 0),
  ADD COLUMN delivery_fee numeric(10,2) CHECK (delivery_fee >= 0),
  ADD COLUMN total numeric(10,2) CHECK (total >= 0);

COMMENT ON COLUMN public.orders.items IS 'Lines as priced by the server at checkout: name, sku, lens, quantity, unit, total.';
COMMENT ON COLUMN public.orders.destination IS 'Delivery: region, gps, town, landmark. Pickup: branch.';