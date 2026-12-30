import { Link, useParams } from "react-router";
import { rupees } from "../api";
import { useApi } from "../store";
import { Status, wrap } from "../shared";

export default function Confirmation() {
  const { reference } = useParams();
  const { data, error } = useApi(`/orders/${encodeURIComponent(reference)}`);

  if (!data) {
    return (
      <div className={wrap}>
        <Status error={error} message="Fetching your order confirmation…" />
      </div>
    );
  }

  return (
    <div className={`${wrap} max-w-2xl`}>
      <div className="card-heritage overflow-hidden">
        <div className="bg-forest px-6 py-10 text-center text-cream sm:px-10">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-mustard text-forest-dark shadow-md">
            <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.8">
              <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-mustard">Order confirmed</p>
          <h1 className="mt-2 text-3xl text-cream sm:text-4xl">Shukriya! Your feast is underway.</h1>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/25 bg-forest-dark/60 px-5 py-2 text-sm">
            <span className="text-cream/75">Reference:</span>
            <strong className="font-mono tracking-wider text-mustard">{data.reference}</strong>
          </p>
        </div>

        <div className="p-6 sm:p-10">
          {data.branch && (
            <div className="rounded-2xl border border-forest/10 bg-sage-soft/45 p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                {data.type === "delivery" ? "Delivering from" : "Ready for pickup at"}
              </p>
              <p className="mt-1 font-display text-xl font-bold text-forest">{data.branch.name} — Ahmedabad</p>
              <p className="mt-1 text-charcoal/80">{data.branch.address}</p>
              <p className="mt-1 text-forest">
                Phone:{" "}
                <a className="font-semibold underline" href={`tel:${data.branch.phone.replace(/\s/g, "")}`}>
                  {data.branch.phone}
                </a>
              </p>
            </div>
          )}

          <h2 className="mt-8 text-2xl text-forest">Items ordered</h2>
          <ul className="mt-4 divide-y divide-forest/12">
            {data.items.map((item, idx) => (
              <li key={idx} className="flex items-start justify-between gap-4 py-3.5 text-sm">
                <div>
                  <p className="font-semibold text-forest">
                    {item.quantity} × {item.name}
                  </p>
                  {item.options && <p className="mt-0.5 text-xs text-charcoal/65">{item.options}</p>}
                </div>
                <span className="font-semibold text-forest">{rupees(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-forest/15 pt-4 text-sm text-charcoal/80">
            <div className="flex justify-between">
              <dt>Delivery fee</dt>
              <dd>{rupees(data.deliveryFee)}</dd>
            </div>
            <div className="flex justify-between text-lg font-bold text-forest">
              <dt>Total due on {data.type === "delivery" ? "delivery" : "collection"}</dt>
              <dd>{rupees(data.total)}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/menu">
              Back to the menu
            </Link>
            <Link className="btn-secondary" to="/">
              Return home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
