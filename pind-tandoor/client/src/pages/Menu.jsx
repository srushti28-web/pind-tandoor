import { useState } from "react";
import { rupees } from "../api";
import { useApi } from "../store";
import {
  BranchNotSelectedBanner,
  BranchPicker,
  DietBadge,
  Photo,
  SkeletonGrid,
  Status,
  wrap,
} from "../shared";

function DishCard({ dish: d, branchId, add }) {
  const [spice, setSpice] = useState("Medium");
  const [extras, setExtras] = useState([]);
  const [added, setAdded] = useState(false);

  const toggle = (name) => {
    setAdded(false);
    setExtras((prev) => (prev.includes(name) ? prev.filter((e) => e !== name) : [...prev, name].sort()));
  };

  const extrasTotal = extras.reduce((sum, name) => sum + (d.extras?.find((e) => e.name === name)?.price ?? 0), 0);
  const unavailable = branchId && !d.available;

  return (
    <li
      className={`card-heritage flex flex-col overflow-hidden ${
        unavailable ? "opacity-75 grayscale-[25%]" : "hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(25,59,50,0.26)]"
      }`}
    >
      <div className="relative overflow-hidden bg-cream-deep">
        <Photo dish={d} />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <DietBadge diet={d.diet} />
          {d.featured && (
            <span className="rounded-full bg-mustard px-2.5 py-0.5 text-xs font-semibold text-forest-dark shadow-sm">
              Signature
            </span>
          )}
        </div>
        {unavailable && (
          <div className="absolute inset-0 grid place-items-center bg-forest-dark/55 backdrop-blur-[1px]">
            <span className="rounded-full border border-cream/30 bg-forest-dark/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-cream">
              Currently unavailable
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl text-forest">{d.name}</h3>
          <span className="shrink-0 font-sans text-base font-bold text-forest">
            {rupees(d.price + extrasTotal)}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">{d.description}</p>

        {/* Branch not selected / Unavailable / Available controls */}
        <div className="mt-4 border-t border-forest/10 pt-4">
          {!branchId ? (
            <p className="flex items-center gap-2 rounded-xl bg-[#fcf3dc] px-3 py-2 text-xs font-medium text-forest">
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Choose a branch above to check availability &amp; order.
            </p>
          ) : unavailable ? (
            <button type="button" disabled className="btn-secondary w-full py-2 text-xs">
              Sold out at this branch
            </button>
          ) : (
            <>
              {(d.spicy || d.extras?.length > 0) && (
                <details className="mb-3 rounded-xl border border-forest/12 bg-cream/60 px-3.5 py-2.5 text-sm">
                  <summary className="cursor-pointer font-semibold text-forest">
                    Customise dish {extras.length > 0 ? `(${extras.length} extra)` : ""}
                  </summary>
                  <div className="mt-3 space-y-3">
                    {d.spicy && (
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest/75">
                        Spice level
                        <select
                          className="field mt-1 py-2 text-sm normal-case tracking-normal"
                          value={spice}
                          onChange={(e) => {
                            setSpice(e.target.value);
                            setAdded(false);
                          }}
                        >
                          <option>Mild</option>
                          <option>Medium</option>
                          <option>Hot</option>
                        </select>
                      </label>
                    )}
                    {d.extras?.map((e) => (
                      <label key={e.name} className="flex cursor-pointer items-center justify-between gap-2 text-sm text-charcoal">
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="size-4 accent-forest"
                            checked={extras.includes(e.name)}
                            onChange={() => toggle(e.name)}
                          />
                          {e.name}
                        </span>
                        <span className="font-medium text-forest">+{rupees(e.price)}</span>
                      </label>
                    ))}
                  </div>
                </details>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="btn-primary flex-1 py-2.5 text-sm"
                  onClick={() => {
                    add(d._id, d.spicy ? spice : undefined, extras);
                    setAdded(true);
                  }}
                >
                  {added ? "Add another" : "Add to cart"}
                </button>
                {added && (
                  <span role="status" className="text-xs font-semibold text-forest">
                    ✓ Added
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Menu(store) {
  const { branches, branchId, setBranchId, add } = store;
  const { data, error } = useApi(branchId ? `/branches/${branchId}/menu` : "/menu");
  const [category, setCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState("all");

  const categories = [...new Set(data?.map((d) => d.category) ?? [])];
  const filtered = (data ?? []).filter((d) => {
    const matchCat = category === "All" || d.category === category;
    const matchDiet = dietFilter === "all" || d.diet === dietFilter;
    return matchCat && matchDiet;
  });

  const visibleCategories = categories.filter((c) => filtered.some((d) => d.category === c));

  return (
    <div className={wrap}>
      {/* Page header */}
      <div className="mb-8 flex flex-col justify-between gap-6 border-b border-forest/15 pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow">The Kitchen</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">Our Menu</h1>
          <p className="mt-3 max-w-xl text-base text-charcoal/75">
            Charcoal-grilled starters, slow-simmered curries, fresh tandoor breads, and chilled village lassi.
          </p>
        </div>
        <BranchPicker branches={branches} branchId={branchId} setBranchId={setBranchId} />
      </div>

      {/* Branch not selected banner */}
      {!branchId && branches.data && (
        <div className="mb-8">
          <BranchNotSelectedBanner branches={branches} branchId={branchId} setBranchId={setBranchId} />
        </div>
      )}

      {/* Category & Diet filters */}
      {data && data.length > 0 && (
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className="cursor-pointer rounded-full border border-forest/25 bg-cream-soft px-4 py-2 text-sm font-medium text-forest transition hover:border-forest aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-cream"
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Filter by diet">
            {[
              ["all", "All"],
              ["veg", "Veg only"],
              ["non-veg", "Non-veg"],
            ].map(([val, label]) => (
              <button
                key={val}
                type="button"
                aria-pressed={dietFilter === val}
                onClick={() => setDietFilter(val)}
                className="cursor-pointer rounded-full border border-forest/20 px-3.5 py-1.5 text-xs font-semibold text-charcoal/80 transition hover:border-forest aria-pressed:border-terracotta aria-pressed:bg-terracotta aria-pressed:text-cream-soft"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading state */}
      {!data && !error && <SkeletonGrid count={6} />}

      {/* Error state */}
      {error && <Status error={error} />}

      {/* Empty menu state */}
      {data && filtered.length === 0 && (
        <div className="rounded-3xl border border-forest/15 bg-cream-soft px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold text-forest">No dishes found</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/75">
            {data.length === 0
              ? "Our menu is currently being refreshed. Please check back shortly or call your nearest Ahmedabad branch."
              : "No dishes match the selected category and dietary filter."}
          </p>
          {(category !== "All" || dietFilter !== "all") && (
            <button
              type="button"
              className="btn-secondary mt-6"
              onClick={() => {
                setCategory("All");
                setDietFilter("all");
              }}
            >
              Reset filters
            </button>
          )}
        </div>
      )}

      {/* Dish groups */}
      {visibleCategories.map((c) => (
        <section key={c} className="mt-12 first:mt-0">
          <div className="mb-6 flex items-baseline justify-between border-b border-forest/15 pb-3">
            <h2 className="text-3xl text-forest">{c}</h2>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              {filtered.filter((d) => d.category === c).length} dishes
            </span>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered
              .filter((d) => d.category === c)
              .map((d) => (
                <DishCard key={d._id + branchId} dish={d} branchId={branchId} add={add} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
