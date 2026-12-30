import { useState } from "react";
import { TandoorMark } from "./components/Logo";

export const wrap = "mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16";

export function Status({ error, message = "Preparing our kitchen…" }) {
  if (error) {
    return (
      <div
        role="alert"
        className="mx-auto my-6 flex max-w-xl flex-col items-center gap-3 rounded-2xl border border-terracotta/30 bg-[#fdf3ef] px-6 py-8 text-center"
      >
        <span className="grid size-12 place-items-center rounded-full bg-terracotta/15 text-terracotta">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4m0 4h.01" strokeLinecap="round" />
          </svg>
        </span>
        <p className="font-display text-xl font-bold text-forest">Something went wrong</p>
        <p className="text-sm text-charcoal/80">{error}</p>
      </div>
    );
  }
  return (
    <div role="status" className="py-10 text-center">
      <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-forest/15 bg-cream-soft px-5 py-3 shadow-sm">
        <span className="size-4 animate-spin rounded-full border-2 border-forest/20 border-t-terracotta" />
        <span className="text-sm font-medium text-forest">{message}</span>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 3 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border border-forest/10 bg-cream-soft">
          <div className="aspect-[4/3] w-full animate-pulse bg-cream-deep" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-2/3 animate-pulse rounded-md bg-cream-deep" />
            <div className="h-4 w-full animate-pulse rounded-md bg-cream-deep/80" />
            <div className="h-4 w-1/3 animate-pulse rounded-md bg-cream-deep/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DietBadge({ diet }) {
  const isVeg = diet === "veg";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        isVeg
          ? "border-forest/25 bg-forest/8 text-forest"
          : "border-terracotta/30 bg-terracotta/10 text-terracotta-dark"
      }`}
    >
      <span
        className={`inline-flex size-3 items-center justify-center rounded-[3px] border ${
          isVeg ? "border-forest" : "border-terracotta"
        }`}
        aria-hidden="true"
      >
        <span className={`size-1.5 rounded-full ${isVeg ? "bg-forest" : "bg-terracotta"}`} />
      </span>
      {isVeg ? "Veg" : "Non-veg"}
    </span>
  );
}

export function Photo({ dish, className = "", aspect = "aspect-[4/3]" }) {
  const [missing, setMissing] = useState(false);
  if (!dish.image || missing) {
    return (
      <div
        className={`flex ${aspect} flex-col items-center justify-center gap-2 bg-forest text-mustard ${className}`}
        aria-hidden="true"
      >
        <TandoorMark className="size-12" variant="light" />
        <span className="font-display text-lg font-semibold tracking-wide text-cream/90">
          {dish.name}
        </span>
      </div>
    );
  }
  return (
    <img
      src={dish.image}
      alt={dish.name}
      loading="lazy"
      onError={() => setMissing(true)}
      className={`${aspect} w-full object-cover ${className}`}
    />
  );
}

export function BranchPicker({ branches, branchId, setBranchId, label = "Select Ahmedabad branch" }) {
  const selected = branches.data?.find((b) => b._id === branchId);
  return (
    <div className="flex flex-col gap-1.5 sm:max-w-sm">
      <label htmlFor="branch-select" className="text-xs font-semibold uppercase tracking-[0.16em] text-forest/75">
        {label}
      </label>
      <div className="relative">
        <select
          id="branch-select"
          className={`field mt-0 appearance-none pr-10 font-medium ${
            !branchId ? "border-mustard bg-[#fdf7e7]" : "border-forest/25"
          }`}
          value={branchId}
          onChange={(e) => setBranchId(e.target.value)}
        >
          <option value="">Choose a branch to order from…</option>
          {branches.data?.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name} — Ahmedabad
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-forest/65"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      {selected && (
        <p className="text-xs text-forest/70">
          Ordering from <strong className="text-forest">{selected.name}</strong> · {selected.hours}
        </p>
      )}
    </div>
  );
}

export function BranchNotSelectedBanner({ branches, branchId, setBranchId }) {
  return (
    <div className="rounded-2xl border border-mustard/60 bg-[#fcf3dc] p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-mustard/30 text-forest">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-forest">Select a branch to start ordering</h3>
            <p className="mt-0.5 text-sm text-charcoal/80">
              Menu availability and prices vary slightly across our three Ahmedabad kitchens.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {branches.data?.map((b) => (
            <button
              key={b._id}
              type="button"
              onClick={() => setBranchId(b._id)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition ${
                branchId === b._id
                  ? "border-forest bg-forest text-cream"
                  : "border-forest/25 bg-cream-soft text-forest hover:border-forest hover:bg-forest hover:text-cream"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Branches({ branches, branchId, setBranchId, onPick, showMaps = true }) {
  if (!branches.data) return <Status error={branches.error} message="Loading Ahmedabad branches…" />;
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {branches.data.map((b, idx) => {
        const isSelected = branchId === b._id;
        return (
          <li
            key={b._id}
            className={`card-heritage flex flex-col overflow-hidden ${
              isSelected ? "ring-2 ring-mustard border-mustard" : ""
            }`}
          >
            {showMaps && (
              <div className="relative h-44 w-full overflow-hidden border-b border-forest/10 bg-sage-soft">
                <iframe
                  title={`Map of Pind & Tandoor ${b.name}`}
                  loading="lazy"
                  className="h-full w-full border-0"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed`}
                />
                <span className="absolute left-3 top-3 rounded-full bg-forest/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mustard shadow-sm">
                  Branch 0{idx + 1}
                </span>
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  {!showMaps && (
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                      Branch 0{idx + 1} · Ahmedabad
                    </span>
                  )}
                  <h3 className="text-2xl text-forest">{b.name}</h3>
                </div>
                {isSelected && (
                  <span className="rounded-full bg-sage-soft px-2.5 py-1 text-[11px] font-semibold text-forest">
                    Selected
                  </span>
                )}
              </div>

              <dl className="mt-4 flex-1 space-y-2.5 text-sm text-charcoal/85">
                <div className="flex items-start gap-2.5">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <dd>{b.address}</dd>
                </div>
                <div className="flex items-start gap-2.5">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" strokeLinecap="round" />
                  </svg>
                  <dd>{b.hours}</dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <dd>
                    <a className="font-medium text-forest underline decoration-forest/30 underline-offset-2 hover:text-terracotta" href={`tel:${b.phone.replace(/\s/g, "")}`}>
                      {b.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <dd>
                    <a className="text-forest underline decoration-forest/30 underline-offset-2 hover:text-terracotta" href={`mailto:${b.email}`}>
                      {b.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="btn-primary flex-1 py-2.5 text-xs sm:text-sm"
                  onClick={() => {
                    setBranchId(b._id);
                    onPick?.();
                  }}
                >
                  {isSelected ? "Order from here" : `Select ${b.name}`}
                </button>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-forest/25 px-4 py-2.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-forest/5"
                >
                  Map ↗
                </a>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
