import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import BranchesPage from "./pages/BranchesPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Confirmation from "./pages/Confirmation";
import { useApi } from "./store";
import { BrandLogo } from "./components/Logo";
import "./index.css";

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/branches", label: "Branches" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Header({ count, selectedBranch }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-mustard/20 bg-forest text-cream shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Pind & Tandoor home">
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition ${
                  isActive
                    ? "text-mustard underline decoration-mustard decoration-2 underline-offset-8"
                    : "text-cream/85 hover:text-mustard"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {selectedBranch && (
            <Link
              to="/branches"
              className="hidden rounded-full border border-cream/20 bg-forest-dark/60 px-3 py-1.5 text-xs font-medium text-cream/90 transition hover:border-mustard lg:inline-flex lg:items-center lg:gap-1.5"
              title="Change branch"
            >
              <span className="size-1.5 rounded-full bg-mustard" aria-hidden="true" />
              {selectedBranch.name}
            </Link>
          )}

          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="btn-mustard px-4 py-2 text-xs sm:text-sm"
            aria-label={`View cart, ${count} items`}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M6 7h15l-1.5 9h-12L6 7Z" strokeLinejoin="round" />
              <path d="M6 7 5 4H2" strokeLinecap="round" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="18" cy="20" r="1.4" />
            </svg>
            <span>Cart</span>
            <span className="grid min-w-[1.25rem] place-items-center rounded-full bg-forest px-1.5 py-0.5 text-[11px] font-bold text-cream">
              {count}
            </span>
          </Link>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-cream/25 text-cream md:hidden cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-cream/15 bg-forest-dark px-5 py-4 md:hidden">
          <ul className="space-y-1">
            {navItems.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive ? "bg-forest text-mustard" : "text-cream/90 hover:bg-forest/70"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          {selectedBranch && (
            <p className="mt-3 border-t border-cream/10 px-4 pt-3 text-xs text-cream/70">
              Active branch: <strong className="text-mustard">{selectedBranch.name}</strong>
            </p>
          )}
        </nav>
      )}
    </header>
  );
}

function Footer({ branches }) {
  return (
    <footer className="mt-16 bg-forest text-cream">
      <div className="phulkari-rule" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <BrandLogo variant="light" size="lg" />
          <p className="mt-4 text-sm leading-relaxed text-cream/75">
            Contemporary Punjabi heritage dining across three kitchens in Ahmedabad. Slow-simmered dals, charcoal-fired tandoors, and warm village hospitality.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-mustard">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition hover:text-mustard">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/cart" className="transition hover:text-mustard">
                Cart &amp; Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-mustard">Ahmedabad Branches</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            {(branches.data ?? []).map((b) => (
              <li key={b._id}>
                <Link to="/branches" className="font-medium text-cream transition hover:text-mustard">
                  {b.name}
                </Link>
                <p className="text-xs text-cream/60">{b.hours}</p>
              </li>
            ))}
            {!branches.data && (
              <>
                <li>SG Highway</li>
                <li>CG Road</li>
                <li>Sindhu Bhavan Road</li>
              </>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold text-mustard">Connect</h3>
          <p className="mt-4 text-sm text-cream/80">
            <a href="mailto:namaste@pindandtandoor.in" className="hover:text-mustard">
              namaste@pindandtandoor.in
            </a>
          </p>
          <p className="mt-1.5 text-sm text-cream/80">Daily · 11:30 am – 11:00 pm</p>
          <div className="mt-5 flex gap-3">
            {["Instagram", "Facebook", "YouTube"].map((name) => (
              <a
                key={name}
                href="#"
                className="rounded-full border border-cream/25 px-3 py-1.5 text-xs font-medium text-cream/85 transition hover:border-mustard hover:text-mustard"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 bg-forest-dark/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-4 text-xs text-cream/60 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Pind &amp; Tandoor. All rights reserved.</p>
          <p>Free delivery on food orders of ₹600 or more.</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [branchId, setBranchId] = useState(() => load("branch", ""));
  const [cart, setCart] = useState(() => load("cart2", []));
  const branches = useApi("/branches");

  useEffect(() => {
    try {
      localStorage.setItem("branch", JSON.stringify(branchId));
      localStorage.setItem("cart2", JSON.stringify(cart));
    } catch {
      /* storage blocked */
    }
  }, [branchId, cart]);

  useEffect(() => {
    if (branches.data && branchId && !branches.data.some((b) => b._id === branchId)) {
      setBranchId("");
    }
  }, [branches.data, branchId]);

  const add = (id, spice, extras = []) =>
    setCart((c) => {
      const key = [id, spice, ...extras].join("|");
      return c.some((l) => l.key === key)
        ? c.map((l) => (l.key === key ? { ...l, qty: Math.min(l.qty + 1, 20) } : l))
        : [...c, { key, id, spice, extras, qty: 1 }];
    });

  const setQty = (key, q) =>
    setCart((c) =>
      c.flatMap((l) => (l.key !== key ? [l] : q < 1 ? [] : [{ ...l, qty: Math.min(q, 20) }]))
    );

  const selectedBranch = branches.data?.find((b) => b._id === branchId);
  const store = { branches, branchId, setBranchId, selectedBranch, cart, add, setQty, clear: () => setCart([]) };
  const count = cart.reduce((a, l) => a + l.qty, 0);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-cream text-charcoal">
        <Header count={count} selectedBranch={selectedBranch} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home {...store} />} />
            <Route path="/menu" element={<Menu {...store} />} />
            <Route path="/branches" element={<BranchesPage {...store} />} />
            <Route path="/about" element={<About {...store} />} />
            <Route path="/contact" element={<Contact {...store} />} />
            <Route path="/cart" element={<Cart {...store} />} />
            <Route path="/order/:reference" element={<Confirmation />} />
            <Route
              path="*"
              element={
                <div className="mx-auto max-w-xl px-5 py-24 text-center">
                  <p className="eyebrow justify-center">404</p>
                  <h1 className="mt-3 text-4xl">Page not found</h1>
                  <p className="mt-3 text-charcoal/75">
                    That corner of the village doesn&apos;t seem to exist. Head back to our menu for fresh tandoor fare.
                  </p>
                  <Link className="btn-primary mt-6" to="/menu">
                    Explore the menu
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer branches={branches} />
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
