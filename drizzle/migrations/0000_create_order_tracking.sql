CREATE TYPE public.order_status AS ENUM ('placed', 'preparing', 'packed', 'on_the_way', 'delivered');

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE,
  email text NOT NULL,
  status public.order_status NOT NULL DEFAULT 'placed',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.order_status_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  status public.order_status NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX order_status_events_order_id_idx ON public.order_status_events (order_id, created_at);
GRANT ALL ON public.order_status_events TO service_role;
ALTER TABLE public.order_status_events ENABLE ROW LEVEL SECURITY;

-- Normalise the order number and email, and record each status change.
CREATE OR REPLACE FUNCTION public.orders_before_write()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.reference := upper(btrim(NEW.reference));
  NEW.email := lower(btrim(NEW.email));
  NEW.updated_at := now();
  RETURN NEW;
END $$;
CREATE TRIGGER orders_before_write BEFORE INSERT OR UPDATE ON public.orders
FOR EACH ROW EXECUTE FUNCTION public.orders_before_write();

CREATE OR REPLACE FUNCTION public.orders_log_status()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'INSERT' OR NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO public.order_status_events (order_id, status) VALUES (NEW.id, NEW.status);
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER orders_log_status AFTER INSERT OR UPDATE ON public.orders
FOR EACH ROW EXECUTE FUNCTION public.orders_log_status();
REVOKE EXECUTE ON FUNCTION public.orders_log_status() FROM public, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.orders_before_write() FROM public, anon, authenticated;

-- The only public way in: one order's status, when the order number and email both match.
CREATE OR REPLACE FUNCTION public.track_order(_reference text, _email text)
RETURNS TABLE (reference text, status public.order_status, updated_at timestamptz, events jsonb)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT o.reference, o.status, o.updated_at,
    COALESCE((SELECT jsonb_agg(jsonb_build_object('status', e.status, 'at', e.created_at) ORDER BY e.created_at)
              FROM public.order_status_events e WHERE e.order_id = o.id), '[]'::jsonb)
  FROM public.orders o
  WHERE o.reference = upper(btrim(_reference)) AND o.email = lower(btrim(_email))
  LIMIT 1
$$;
REVOKE EXECUTE ON FUNCTION public.track_order(text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.track_order(text, text) TO anon, authenticated, service_role;