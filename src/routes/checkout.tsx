import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Link, createFileRoute, useHydrated, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Banknote, CreditCard, Landmark, Loader2, Lock, MapPin, ShoppingBag, Smartphone, Store, Truck } from "lucide-react";
import { DARK_DOCUMENT, Page, card, container, eyebrow, field, pageHead, primaryButton } from "@/components/site/page-kit";
import { cart, useCart } from "@/lib/cart";
import { formatPrice, productPhoto } from "@/lib/catalog";
import { BRANCHES, MOMO_NETWORKS, PAYMENT_METHODS, REGIONS, checkoutErrors, deliveryFee, rememberPlacedOrder, type PaymentMethod, type Region } from "@/lib/checkout";
import { placeOrder } from "@/lib/checkout.functions";
import { addressesQuery, ordersQuery, profileQuery, type SavedAddress } from "@/lib/account-data";
import { useSession } from "@/lib/auth-session";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [...pageHead("Checkout — Affordables", "Choose delivery or branch pickup and how you would like to pay.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Checkout,
});

const METHOD_ICONS: Record<PaymentMethod, typeof Smartphone> = { momo: Smartphone, card: CreditCard, bank: Landmark, cod: Banknote };
const choiceCard = "flex h-full cursor-pointer items-start gap-3 rounded-2xl border border-border bg-background p-4 transition-colors hover:bg-muted peer-checked:border-primary peer-checked:bg-primary/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring";

function Field({ label, error, hint, children }: { label: string; error: string | undefined; hint?: string; children: (props: { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined }) => ReactNode }) {
  const id = useId();
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">{label}</label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined })}
      {error ? <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-destructive">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <section className={`${card} p-5 md:p-7`}>
      <h2 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-foreground">
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{number}</span>{title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Checkout() {
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const summary = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [region, setRegion] = useState("");
  const [gps, setGps] = useState("");
  const [town, setTown] = useState("");
  const [landmark, setLandmark] = useState("");
  const [branch, setBranch] = useState<string>(BRANCHES[0].id);
  const [method, setMethod] = useState<PaymentMethod>("momo");
  const [network, setNetwork] = useState<string>(MOMO_NETWORKS[0].id);
  const [momoNumber, setMomoNumber] = useState("");
  const [tried, setTried] = useState(false);
  const [leaving, setLeaving] = useState(false);

  // Signed-in shoppers get their details filled in and can pick a saved address.
  const { user } = useSession();
  const profile = useQuery({ ...profileQuery, enabled: user !== null }).data;
  const saved = useQuery({ ...addressesQuery, enabled: user !== null }).data ?? [];
  const [filled, setFilled] = useState(false);
  const useAddress = (address: SavedAddress) => {
    setMode("delivery");
    setRegion(address.region);
    setGps(address.gps);
    setTown(address.area);
    setLandmark(address.landmark);
  };
  useEffect(() => {
    if (!profile || filled) return;
    setFilled(true);
    setName((current) => current || profile.fullName);
    setEmail((current) => current || profile.email);
    setPhone((current) => current || profile.phone);
  }, [profile, filled]);

  const place = useServerFn(placeOrder);
  const order = useMutation({
    mutationFn: place,
    onSuccess: async ({ order: placed }) => {
      if (!placed) throw new Error("empty");
      setLeaving(true);
      rememberPlacedOrder(placed);
      // The new order shows up in "My orders" straight away.
      void queryClient.invalidateQueries({ queryKey: ordersQuery.queryKey });
      await navigate({ to: "/order-confirmed/$reference", params: { reference: placed.reference } });
      cart.clear();
    },
  });

  // The cart is saved on the shopper's device, so nothing is known until the page is live in the browser.
  if (!hydrated || leaving) return <Page><section className={`${container} min-h-[60dvh]`} aria-busy="true" /></Page>;

  if (summary.items.length === 0) {
    return (
      <Page>
        <section className={container}>
          <div className={`${card} mx-auto grid max-w-2xl place-items-center px-6 py-16 text-center`}>
            <span className="grid size-20 place-items-center rounded-full bg-muted text-tint"><ShoppingBag className="size-9" aria-hidden /></span>
            <h1 className="mt-8 text-3xl font-semibold tracking-tight text-foreground">Nothing to check out yet</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">Add a pair to your cart and come back here to place your order.</p>
            <Link to="/store" className={`${primaryButton} mt-8`}>Continue Shopping <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </section>
      </Page>
    );
  }

  const input = {
    name, email, phone,
    fulfilment: mode === "pickup" ? { mode, branch } : { mode, region, gps, town, landmark },
    payment: method === "momo" ? { method, network, number: momoNumber } : { method },
    cart: summary.promo ? { lines: summary.items.map((item) => item.line), promo: summary.promo } : { lines: summary.items.map((item) => item.line) },
  };
  const errors = tried ? checkoutErrors(input) : {};
  const knownRegion = (REGIONS as readonly string[]).includes(region) ? (region as Region) : undefined;
  const fee = mode === "pickup" ? 0 : knownRegion ? deliveryFee(summary, { mode: "delivery", region: knownRegion }) : undefined;
  const feeText = mode === "pickup" ? "Free pickup" : summary.freeDelivery ? "Free" : fee === undefined ? "Choose your region" : formatPrice(fee);
  const total = summary.total + (fee ?? 0);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    const problems = checkoutErrors(input);
    if (Object.keys(problems).length > 0) {
      // Bring the first problem into view once the messages are on the page.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    order.mutate({ data: input });
  };

  return (
    <Page>
      <form onSubmit={submit} noValidate className={container}>
        <p className={eyebrow}>Checkout</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">Checkout</h1>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start lg:gap-8">
          <div className="grid min-w-0 gap-5">
            <Step number={1} title="Your details">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2"><Field label="Full name" error={errors["name"]}>{(props) => <input {...props} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className={field} />}</Field></div>
                <Field label="Email" error={errors["email"]} hint="Your order number and updates go here.">{(props) => <input {...props} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className={field} />}</Field>
                <Field label="Phone (WhatsApp)" error={errors["phone"]}>{(props) => <input {...props} type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" placeholder="024 123 4567" className={field} />}</Field>
              </div>
            </Step>

            <Step number={2} title="Delivery or pickup">
              <fieldset>
                <legend className="sr-only">How would you like to get your order?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <input type="radio" name="fulfilment" className="peer sr-only" checked={mode === "delivery"} onChange={() => setMode("delivery")} />
                    <span className={choiceCard}><Truck className="mt-0.5 size-5 shrink-0 text-tint" aria-hidden /><span><span className="block text-sm font-semibold text-foreground">Deliver to my address</span><span className="mt-1 block text-xs text-muted-foreground">Anywhere in Ghana, with your GhanaPost GPS address.</span></span></span>
                  </label>
                  <label className="block">
                    <input type="radio" name="fulfilment" className="peer sr-only" checked={mode === "pickup"} onChange={() => setMode("pickup")} />
                    <span className={choiceCard}><Store className="mt-0.5 size-5 shrink-0 text-tint" aria-hidden /><span><span className="block text-sm font-semibold text-foreground">Pick up at a branch</span><span className="mt-1 block text-xs text-muted-foreground">Free. We message you when it is ready.</span></span></span>
                  </label>
                </div>
              </fieldset>

              {mode === "delivery" && saved.length > 0 && (
                <div className="mt-5">
                  <p className="mb-2 text-sm font-medium text-foreground">Use a saved address</p>
                  <div className="flex flex-wrap gap-2">
                    {saved.map((address) => (
                      <button key={address.id} type="button" onClick={() => useAddress(address)} aria-pressed={gps === address.gps && town === address.area} className="inline-flex h-10 max-w-full items-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground">
                        <MapPin className="size-4 shrink-0" aria-hidden /><span className="min-w-0 truncate">{address.label} · {address.area}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {mode === "delivery" ? (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Region" error={errors["fulfilment.region"]}>{(props) => (
                    <select {...props} value={region} onChange={(event) => setRegion(event.target.value)} autoComplete="address-level1" className={field}>
                      <option value="">Choose a region</option>
                      {REGIONS.map((item) => <option key={item} value={item}>{item}</option>)}
                    </select>
                  )}</Field>
                  <Field label="GhanaPost GPS address" error={errors["fulfilment.gps"]} hint="Find it in the GhanaPostGPS app, e.g. GA-183-8164.">{(props) => <input {...props} value={gps} onChange={(event) => setGps(event.target.value)} autoCapitalize="characters" autoComplete="off" placeholder="GA-183-8164" className={`${field} uppercase placeholder:normal-case`} />}</Field>
                  <Field label="Town or area" error={errors["fulfilment.town"]}>{(props) => <input {...props} value={town} onChange={(event) => setTown(event.target.value)} autoComplete="address-level2" className={field} />}</Field>
                  <Field label="Landmark (optional)" error={errors["fulfilment.landmark"]}>{(props) => <input {...props} value={landmark} onChange={(event) => setLandmark(event.target.value)} autoComplete="off" placeholder="Near…" className={field} />}</Field>
                </div>
              ) : (
                <fieldset className="mt-5">
                  <legend className="mb-2 text-sm font-medium text-foreground">Choose a branch</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {BRANCHES.map((item) => (
                      <label key={item.id} className="block">
                        <input type="radio" name="branch" className="peer sr-only" checked={branch === item.id} onChange={() => setBranch(item.id)} />
                        <span className={choiceCard}><MapPin className="mt-0.5 size-5 shrink-0 text-tint" aria-hidden /><span><span className="block text-sm font-semibold text-foreground">{item.name}</span><span className="mt-1 block text-xs text-muted-foreground">{item.city}</span></span></span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </Step>

            <Step number={3} title="Payment">
              <fieldset>
                <legend className="sr-only">How would you like to pay?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PAYMENT_METHODS.map((item) => {
                    const Icon = METHOD_ICONS[item.id];
                    return (
                      <label key={item.id} className="block">
                        <input type="radio" name="payment" className="peer sr-only" checked={method === item.id} onChange={() => setMethod(item.id)} />
                        <span className={choiceCard}><Icon className="mt-0.5 size-5 shrink-0 text-tint" aria-hidden /><span><span className="block text-sm font-semibold text-foreground">{item.name}</span><span className="mt-1 block text-xs text-muted-foreground">{item.text}</span></span></span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {method === "momo" && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Network" error={errors["payment.network"]}>{(props) => (
                    <select {...props} value={network} onChange={(event) => setNetwork(event.target.value)} className={field}>
                      {MOMO_NETWORKS.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                    </select>
                  )}</Field>
                  <Field label="Mobile money number" error={errors["payment.number"]} hint="We send the payment request to this number.">{(props) => <input {...props} type="tel" value={momoNumber} onChange={(event) => setMomoNumber(event.target.value)} placeholder="024 123 4567" className={field} />}</Field>
                </div>
              )}
              {method === "card" && <p className="mt-4 text-sm leading-relaxed text-muted-foreground">After you place the order we email you a secure link to pay by card. We never ask for card details on this page.</p>}
              {method === "bank" && <p className="mt-4 text-sm leading-relaxed text-muted-foreground">After you place the order we email you our bank details. Your order is prepared once the transfer arrives.</p>}
              {method === "cod" && <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{mode === "pickup" ? "Pay at the branch when you collect your order." : "Pay the rider in cash or by mobile money when your order arrives."}</p>}
            </Step>
          </div>

          <aside className={`${card} grid gap-5 p-5 md:p-7 lg:sticky lg:top-36`} aria-label="Order summary">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">Order summary</h2>
            <ul className="grid gap-3">
              {summary.items.map((item) => {
                const image = productPhoto(item.product, item.variant.picks);
                return (
                  <li key={item.key} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                    <span className="relative block size-14 overflow-hidden rounded-xl border border-border bg-muted">
                      {image && <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover" />}
                    </span>
                    <span className="min-w-0"><span className="block truncate text-sm font-semibold text-foreground">{item.product.name}</span><span className="block truncate text-xs text-muted-foreground">Qty {item.line.quantity}{item.line.lens ? " · with lenses" : ""}</span></span>
                    <span className="text-sm font-semibold tabular-nums text-foreground">{formatPrice(item.total)}</span>
                  </li>
                );
              })}
            </ul>
            <dl className="grid gap-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-medium shrink-0 whitespace-nowrap tabular-nums text-foreground">{formatPrice(summary.subtotal)}</dd></div>
              {summary.promo && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Discount ({summary.promo})</dt><dd className="font-medium shrink-0 whitespace-nowrap tabular-nums text-gold">-{formatPrice(summary.discount)}</dd></div>}
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{mode === "pickup" ? "Pickup" : "Delivery"}</dt><dd className="font-medium shrink-0 whitespace-nowrap tabular-nums text-foreground" data-testid="checkout-fee">{feeText}</dd></div>
              <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-3"><dt className="text-base font-semibold text-foreground">Total</dt><dd className="text-2xl font-bold tracking-tight shrink-0 whitespace-nowrap tabular-nums text-foreground" data-testid="checkout-total">{formatPrice(total)}</dd></div>
            </dl>
            <button type="submit" disabled={order.isPending} className={`${primaryButton} w-full`}>
              {order.isPending ? <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <Lock className="size-4" aria-hidden />} {order.isPending ? "Placing your order…" : "Place order"}
            </button>
            {tried && Object.keys(errors).length > 0 && <p role="alert" className="text-sm text-destructive">Please check the highlighted details above.</p>}
            {order.isError && <p role="alert" className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">We could not place your order just now. Nothing has been charged; please try again.</p>}
            <p className="text-xs leading-relaxed text-muted-foreground">By placing your order you agree to our <Link to="/terms" className="underline underline-offset-4 hover:text-foreground">terms</Link> and <Link to="/returns-policy" className="underline underline-offset-4 hover:text-foreground">returns policy</Link>.</p>
            <Link to="/cart" className="text-sm font-semibold text-tint underline-offset-4 hover:underline">Back to cart</Link>
          </aside>
        </div>
      </form>
    </Page>
  );
}
