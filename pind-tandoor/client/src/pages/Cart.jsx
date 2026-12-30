import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api, rupees } from "../api";
import { useApi } from "../store";
import { BranchNotSelectedBanner, BranchPicker, Photo, Status, wrap } from "../shared";

export default function Cart(store) {
  const { branches, branchId, setBranchId, cart, setQty, clear } = store;
  const { data, error } = useApi(branchId ? `/branches/${branchId}/menu` : "/menu");
  const [type, setType] = useState("takeaway");
  const [problem, setProblem] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [sending, setSending] = useState(false);
  const go = useNavigate();

  /* Empty cart state */
  if (!cart.length) {
    return (
      <div className={`${wrap} max-w-2xl text-center`}>
        <div className="rounded-3xl border border-forest/12 bg-cream-soft px-6 py-16 shadow-sm">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage-soft text-forest">
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h15l-1.5 9h-12L6 7Z" strokeLinejoin="round" />
              <path d="M6 7 5 4H2" strokeLinecap="round" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="18" cy="20" r="1.4" />
            </svg>
          </span>
          <h1 className="mt-6 text-3xl sm:text-4xl">Your cart is empty</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/75 sm:text-base">
            Start exploring our clay-oven favourites, slow-simmered dals, and hand-stretched breads to build your meal.
          </p>
          <Link className="btn-primary mt-7" to="/menu">
            Browse the menu
          </Link>
        </div>
      </div>
    );
  }

  /* Loading / error state */
  if (!data) {
    return (
      <div className={wrap}>
        <Status error={error} message="Loading your cart items…" />
      </div>
    );
  }

  const lines = cart.map((l) => {
    const dish = data.find((d) => d._id === l.id);
    const found = l.extras.map((n) => dish?.extras?.find((e) => e.name === n));
    const price = (dish?.price ?? 0) + found.reduce((s, e) => s + (e?.price ?? 0), 0);
    return { ...l, dish, price, bad: !dish || found.includes(undefined) || (branchId && !dish.available) };
  });

  const hasBadItem = lines.some((l) => l.bad);
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const fee = type === "delivery" && subtotal < 600 ? 40 : 0;
  const total = subtotal + fee;

  function validate(customer) {
    const errs = {};
    if (!customer.name || customer.name.trim().length < 2) {
      errs.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[6-9]\d{9}$/.test((customer.phone ?? "").trim())) {
      errs.phone = "Enter a valid 10-digit Indian mobile number starting with 6–9.";
    }
    if (type === "delivery" && (!customer.address || customer.address.trim().length < 10)) {
      errs.address = "Please enter a complete delivery address (at least 10 characters).";
    }
    if (customer.notes && customer.notes.length > 200) {
      errs.notes = "Kitchen notes must be 200 characters or fewer.";
    }
    return errs;
  }

  async function submit(e) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    delete raw.type;
    const errs = validate(raw);
    setFieldErrors(errs);
    setProblem("");
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    try {
      const { reference } = await api("/orders", {
        branchId,
        type,
        customer: {
          name: raw.name.trim(),
          phone: raw.phone.trim(),
          ...(type === "delivery" ? { address: raw.address.trim() } : {}),
          ...(raw.notes?.trim() ? { notes: raw.notes.trim() } : {}),
        },
        expectedTotal: total,
        items: lines.map((l) => ({
          menuItemId: l.id,
          quantity: l.qty,
          spice: l.spice,
          extras: l.extras,
        })),
      });
      clear();
      go(`/order/${reference}`);
    } catch (err) {
      setProblem(err.message);
      setSending(false);
    }
  }

  return (
    <div className={wrap}>
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-forest/15 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">Your Order</h1>
        </div>
        <Link to="/menu" className="text-sm font-semibold text-terracotta hover:text-terracotta-dark">
          ← Add more dishes
        </Link>
      </div>

      {!branchId && branches.data && (
        <div className="mb-8">
          <BranchNotSelectedBanner branches={branches} branchId={branchId} setBranchId={setBranchId} />
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Cart items & totals */}
        <section className="lg:col-span-7">
          <div className="mb-6">
            <BranchPicker branches={branches} branchId={branchId} setBranchId={setBranchId} label="Fulfilment branch" />
          </div>

          <ul className="divide-y divide-forest/12 rounded-2xl border border-forest/10 bg-cream-soft">
            {lines.map((l) => (
              <li key={l.key} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                  {l.dish ? (
                    <Photo dish={l.dish} aspect="h-full w-full" />
                  ) : (
                    <div className="grid h-full place-items-center text-xs text-charcoal/50">N/A</div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-forest">
                      {l.dish?.name ?? "Dish no longer offered"}
                    </h2>
                    <span className="font-semibold text-forest">{rupees(l.price * l.qty)}</span>
                  </div>
                  {[l.spice, ...l.extras].filter(Boolean).length > 0 && (
                    <p className="mt-1 text-xs text-charcoal/65">
                      {[l.spice, ...l.extras].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <p className="mt-0.5 text-xs text-charcoal/55">{rupees(l.price)} each</p>

                  {l.bad && (
                    <p role="alert" className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#fdf3ef] px-2.5 py-1 text-xs font-semibold text-terracotta-dark">
                      Unavailable at this branch — please remove to continue.
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-forest/25 bg-cream px-1 py-0.5">
                      <button
                        type="button"
                        className="grid size-7 cursor-pointer place-items-center rounded-full text-base font-bold text-forest hover:bg-forest/10"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(l.key, l.qty - 1)}
                      >
                        −
                      </button>
                      <span aria-live="polite" className="min-w-[2rem] text-center text-sm font-semibold text-forest">
                        {l.qty}
                      </span>
                      <button
                        type="button"
                        className="grid size-7 cursor-pointer place-items-center rounded-full text-base font-bold text-forest hover:bg-forest/10"
                        aria-label="Increase quantity"
                        onClick={() => setQty(l.key, l.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cursor-pointer text-xs font-semibold text-charcoal/60 underline hover:text-terracotta"
                      onClick={() => setQty(l.key, 0)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Order summary */}
          <div className="mt-6 rounded-2xl border border-forest/10 bg-sage-soft/45 p-6">
            <h3 className="font-display text-xl text-forest">Order Summary</h3>
            <dl className="mt-4 space-y-2 text-sm text-charcoal/85">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium">{rupees(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Delivery fee</dt>
                <dd className="font-medium">
                  {type === "takeaway" ? "₹0 (Takeaway)" : fee === 0 ? "Free" : rupees(fee)}
                </dd>
              </div>
              {type === "delivery" && subtotal < 600 && (
                <p className="rounded-lg bg-mustard/25 px-3 py-2 text-xs font-medium text-forest">
                  Add {rupees(600 - subtotal)} more for free delivery!
                </p>
              )}
              <div className="flex justify-between border-t border-forest/15 pt-3 text-lg font-bold text-forest">
                <dt>Total</dt>
                <dd>{rupees(total)}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Checkout form */}
        <form onSubmit={submit} noValidate className="card-heritage h-fit space-y-5 p-6 sm:p-8 lg:col-span-5">
          <div>
            <h2 className="text-2xl text-forest">Customer Details</h2>
            <p className="mt-1 text-xs text-charcoal/65">Pay on {type === "delivery" ? "delivery" : "collection"}.</p>
          </div>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-forest/75">
              Order type
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {["takeaway", "delivery"].map((t) => (
                <label
                  key={t}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${
                    type === t
                      ? "border-forest bg-forest text-cream"
                      : "border-forest/20 bg-cream text-forest hover:border-forest"
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    className="sr-only"
                    checked={type === t}
                    onChange={() => {
                      setType(t);
                      setFieldErrors((f) => ({ ...f, address: undefined }));
                    }}
                  />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="customer-name" className="block text-sm font-semibold text-forest">
              Full name
            </label>
            <input
              id="customer-name"
              className={`field ${fieldErrors.name ? "field-error" : ""}`}
              name="name"
              placeholder="e.g. Aarav Patel"
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
              onChange={() => fieldErrors.name && setFieldErrors((f) => ({ ...f, name: undefined }))}
            />
            {fieldErrors.name && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-terracotta">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="customer-phone" className="block text-sm font-semibold text-forest">
              Mobile number
            </label>
            <input
              id="customer-phone"
              className={`field ${fieldErrors.phone ? "field-error" : ""}`}
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
              autoComplete="tel-national"
              aria-invalid={Boolean(fieldErrors.phone)}
              onChange={() => fieldErrors.phone && setFieldErrors((f) => ({ ...f, phone: undefined }))}
            />
            {fieldErrors.phone && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-terracotta">
                {fieldErrors.phone}
              </p>
            )}
          </div>

          {type === "delivery" && (
            <div>
              <label htmlFor="customer-address" className="block text-sm font-semibold text-forest">
                Delivery address (Ahmedabad)
              </label>
              <textarea
                id="customer-address"
                className={`field min-h-[88px] ${fieldErrors.address ? "field-error" : ""}`}
                name="address"
                placeholder="House/flat number, building, landmark, area"
                autoComplete="street-address"
                aria-invalid={Boolean(fieldErrors.address)}
                onChange={() => fieldErrors.address && setFieldErrors((f) => ({ ...f, address: undefined }))}
              />
              {fieldErrors.address && (
                <p role="alert" className="mt-1.5 text-xs font-semibold text-terracotta">
                  {fieldErrors.address}
                </p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="customer-notes" className="block text-sm font-semibold text-forest">
              Kitchen notes <span className="font-normal text-charcoal/55">(optional)</span>
            </label>
            <textarea
              id="customer-notes"
              className={`field min-h-[68px] ${fieldErrors.notes ? "field-error" : ""}`}
              name="notes"
              maxLength={200}
              placeholder="Extra onions, no coriander, cutlery needed…"
              onChange={() => fieldErrors.notes && setFieldErrors((f) => ({ ...f, notes: undefined }))}
            />
            {fieldErrors.notes && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-terracotta">
                {fieldErrors.notes}
              </p>
            )}
          </div>

          {/* Order failure state */}
          {problem && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-terracotta/35 bg-[#fdf3ef] p-4 text-sm text-terracotta-dark"
            >
              <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
              </svg>
              <div>
                <p className="font-semibold">Couldn&apos;t place your order</p>
                <p className="mt-0.5 text-xs">{problem}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full py-3.5 text-sm"
            disabled={!branchId || hasBadItem || sending}
          >
            {sending ? "Placing your order…" : `Place order · ${rupees(total)}`}
          </button>

          {!branchId && (
            <p className="text-center text-xs font-medium text-terracotta">
              Please select a branch before placing your order.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
