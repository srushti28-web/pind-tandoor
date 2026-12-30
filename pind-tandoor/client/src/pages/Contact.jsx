import { useNavigate } from "react-router";
import { Branches, wrap } from "../shared";

const social = [
  { name: "Instagram", handle: "@pindandtandoor.ahd", url: "#" },
  { name: "Facebook", handle: "Pind & Tandoor Ahmedabad", url: "#" },
  { name: "YouTube", handle: "The Soul of Punjab Kitchen", url: "#" },
];

export default function Contact(store) {
  const go = useNavigate();

  return (
    <div className={wrap}>
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow">Get in touch</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Contact Pind &amp; Tandoor</h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/80">
          Have a question about an order, allergens, or catering for a gathering in Ahmedabad? Reach out directly by phone, email, or social media.
        </p>
      </div>

      {/* Primary contact cards */}
      <div className="mb-14 grid gap-6 md:grid-cols-3">
        <div className="card-heritage p-7">
          <span className="grid size-11 place-items-center rounded-full bg-forest text-mustard">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
          <h2 className="mt-5 text-2xl">Phone</h2>
          <p className="mt-2 text-sm text-charcoal/75">Direct kitchen line for orders &amp; table requests.</p>
          <a href="tel:+917940001101" className="mt-4 inline-block font-semibold text-terracotta hover:text-terracotta-dark">
            +91 79 4000 1101
          </a>
        </div>

        <div className="card-heritage p-7">
          <span className="grid size-11 place-items-center rounded-full bg-forest text-mustard">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <h2 className="mt-5 text-2xl">Email</h2>
          <p className="mt-2 text-sm text-charcoal/75">For feedback, private events, and catering inquiries.</p>
          <a
            href="mailto:namaste@pindandtandoor.in"
            className="mt-4 inline-block font-semibold text-terracotta hover:text-terracotta-dark"
          >
            namaste@pindandtandoor.in
          </a>
        </div>

        <div className="card-heritage p-7">
          <span className="grid size-11 place-items-center rounded-full bg-forest text-mustard">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" strokeLinecap="round" />
            </svg>
          </span>
          <h2 className="mt-5 text-2xl">Hours</h2>
          <p className="mt-2 text-sm text-charcoal/75">Open every day for lunch, dinner, takeaway, and delivery.</p>
          <p className="mt-4 font-semibold text-forest">11:30 am – 11:00 pm</p>
        </div>
      </div>

      {/* Social links */}
      <section className="mb-14 rounded-3xl border border-forest/10 bg-sage-soft/50 p-7 sm:p-10">
        <p className="eyebrow">Follow along</p>
        <h2 className="mt-2 text-3xl">From our kitchen feed</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {social.map((s) => (
            <a
              key={s.name}
              href={s.url}
              className="flex flex-col justify-between rounded-2xl border border-forest/15 bg-cream-soft p-5 transition hover:-translate-y-0.5 hover:border-forest"
            >
              <span className="font-display text-xl font-bold text-forest">{s.name}</span>
              <span className="mt-2 text-sm font-medium text-terracotta">{s.handle} ↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Branch directory */}
      <h2 className="mb-6 text-3xl">Branch contacts</h2>
      <Branches {...store} onPick={() => go("/menu")} showMaps={false} />
    </div>
  );
}
