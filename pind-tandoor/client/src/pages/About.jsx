import { Link } from "react-router";
import { wrap } from "../shared";

const values = [
  {
    title: "Authentic Craft",
    body: "Every masala is toasted and stone-ground fresh, capturing the layered warmth of traditional Punjabi kitchens without heavy shortcuts.",
  },
  {
    title: "Warm Hospitality",
    body: "In our dining rooms, guests are welcomed with the generosity of a village courtyard — attentive, relaxed, and full of life.",
  },
  {
    title: "Contemporary Heritage",
    body: "We honour brass tableware, clay ovens, and heirloom recipes while presenting them in calm, timeless spaces built for today.",
  },
];

export default function About() {
  return (
    <>
      <section className="bg-forest text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-mustard">About Pind &amp; Tandoor</p>
            <h1 className="mt-3 text-4xl text-cream sm:text-5xl">The Soul of Punjab, right here in Ahmedabad</h1>
            <p className="mt-5 text-base leading-relaxed text-cream/85 sm:text-lg">
              <em>Pind</em> means village. Pind &amp; Tandoor was created to celebrate the honest, celebratory food of a Punjabi village hearth — blistered breads straight off the clay wall, slow-simmered lentils, and cool churned lassi poured high.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/menu" className="btn-primary">
                Explore the menu
              </Link>
              <Link to="/branches" className="btn-ghost-light">
                Visit a branch
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-mustard/30 shadow-2xl">
              <img
                src="/images/story-heritage.jpg"
                alt="Traditional clay tandoor oven and whole spices at Pind & Tandoor"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="phulkari-rule" aria-hidden="true" />

      <section className={wrap}>
        <div className="max-w-2xl">
          <p className="eyebrow">Our Identity</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">What guides every plate</h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((v, idx) => (
            <article key={v.title} className="card-heritage p-7">
              <span className="font-display text-3xl font-bold text-mustard">0{idx + 1}</span>
              <h3 className="mt-3 text-2xl text-forest">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">{v.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-8 rounded-3xl border border-forest/10 bg-sage-soft/50 p-8 sm:p-12 md:grid-cols-2">
          <div>
            <p className="eyebrow">From Punjab to Gujarat</p>
            <h2 className="mt-2 text-3xl">Three kitchens, one heart</h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              With three branches across Ahmedabad, our chefs light the tandoors before lunch and keep the dal simmering gently until late evening — ensuring every takeaway box and dine-in platter carries the exact same soul.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            {[
              ["3", "Ahmedabad branches"],
              ["18 hrs", "Dal simmer time"],
              ["100%", "Charcoal-fired tandoor"],
              ["Daily", "Fresh-churned lassi"],
            ].map(([stat, label]) => (
              <div key={label} className="rounded-2xl border border-forest/10 bg-cream-soft p-5">
                <p className="font-display text-3xl font-bold text-forest">{stat}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-terracotta">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
