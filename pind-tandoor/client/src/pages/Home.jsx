import { Link, useNavigate } from "react-router";
import { rupees } from "../api";
import { useApi } from "../store";
import { Branches, DietBadge, Photo, SkeletonGrid, Status, wrap } from "../shared";

const testimonials = [
  {
    quote: "The Dal Makhani tastes like a winter evening in Amritsar — rich, smoky, and never rushed. Our family's Sunday ritual in Ahmedabad.",
    who: "Meera & Harish Patel",
    branch: "CG Road",
  },
  {
    quote: "Warm service, glowing brass plates, and crisp Amritsari Kulcha that arrives piping hot. Feels celebratory yet completely at home.",
    who: "Simranjit Kaur",
    branch: "Sindhu Bhavan Road",
  },
  {
    quote: "The Paneer Tikka has that real clay-oven char without losing its softness. Easily the best Punjabi meal in town.",
    who: "Rohan Desai",
    branch: "SG Highway",
  },
];

const pillars = [
  {
    title: "Live Clay Tandoor",
    text: "Fired with seasoned charcoal every morning for blistering naan and smoky marinades.",
  },
  {
    title: "Overnight Slow Simmer",
    text: "Our black lentils rest gently on dying embers for 18 hours with churned white butter.",
  },
  {
    title: "Three Ahmedabad Kitchens",
    text: "Consistent village recipes served fresh across CG Road, SG Highway, and Sindhu Bhavan Road.",
  },
];

export default function Home(store) {
  const go = useNavigate();
  const { data, error } = useApi("/menu");
  const featured = data?.filter((d) => d.featured) ?? [];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-forest text-cream">
        <img
          src="/images/hero-tandoor.jpg"
          alt="A spread of authentic Punjabi tandoor dishes, dal makhani, butter chicken, and naan"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-dark/95 via-forest/80 to-forest/35"
          aria-hidden="true"
        />
        <div className="mx-auto flex min-h-[540px] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 lg:min-h-[620px]">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-mustard/40 bg-forest-dark/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-mustard backdrop-blur-sm">
            The Soul of Punjab · Ahmedabad
          </p>
          <h1 className="mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.08] text-cream sm:text-6xl lg:text-7xl">
            Village cooking, straight from the clay oven.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
            Heirloom Punjabi recipes, slow-simmered dals, and hand-stretched breads fired over glowing embers — crafted for dine-in, takeaway, and doorstep delivery.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/menu" className="btn-primary px-8 py-3.5 text-sm">
              Explore Menu &amp; Order
            </Link>
            <Link to="/branches" className="btn-ghost-light px-7 py-3.5 text-sm">
              Find a Branch
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/20 pt-6 text-xs font-medium uppercase tracking-[0.16em] text-cream/80">
            <span>Free delivery over ₹600</span>
            <span>3 Ahmedabad locations</span>
            <span>Daily 11:30 am – 11:00 pm</span>
          </div>
        </div>
      </section>

      <div className="phulkari-rule" aria-hidden="true" />

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Welcome to Pind &amp; Tandoor</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Contemporary Punjabi heritage, rooted in warmth</h2>
          </div>
          <p className="text-base leading-relaxed text-charcoal/80 lg:col-span-7 lg:pl-8 sm:text-lg">
            In Punjabi, <em>pind</em> means village — a place where meals are unhurried, butter is freshly churned, and every guest is welcomed like family. We bring that soulful rhythm to Ahmedabad with stone-ground spices, traditional terracotta tandoors, and thoughtful modern dining.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-forest/10 bg-sage-soft/50 p-6">
              <span className="font-display text-2xl font-bold text-terracotta">0{i + 1}</span>
              <h3 className="mt-3 text-xl text-forest">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured dishes */}
      <section className="border-y border-forest/10 bg-cream-soft/70">
        <div className={wrap}>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">From our kitchen</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">Signature &amp; featured dishes</h2>
            </div>
            <Link to="/menu" className="btn-secondary">
              View full menu →
            </Link>
          </div>

          {!data && !error && <SkeletonGrid count={3} />}
          {error && <Status error={error} />}

          {featured.length > 0 && (
            <ul className="grid gap-7 md:grid-cols-3">
              {featured.map((d) => (
                <li
                  key={d._id}
                  className="card-heritage group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-[0_16px_36px_-18px_rgba(25,59,50,0.28)]"
                >
                  <div className="overflow-hidden bg-cream-deep">
                    <Photo
                      dish={d}
                      className="transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal/55">
                        {d.category}
                      </span>
                      <DietBadge diet={d.diet} />
                    </div>
                    <h3 className="mt-3 text-2xl text-forest">{d.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/75">{d.description}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
                      <span className="text-base font-bold text-forest">From {rupees(d.price)}</span>
                      <Link
                        to="/menu"
                        className="text-sm font-semibold text-terracotta transition hover:text-terracotta-dark"
                      >
                        Order now →
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Restaurant story */}
      <section className={wrap}>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-forest/10 bg-cream-deep shadow-[0_20px_50px_-24px_rgba(25,59,50,0.35)]">
              <img
                src="/images/story-heritage.jpg"
                alt="Fresh naan being baked inside a traditional glowing clay tandoor oven"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-2 hidden rounded-2xl border border-mustard/50 bg-forest px-5 py-4 text-cream shadow-lg sm:block lg:-right-6">
              <p className="font-display text-2xl font-bold text-mustard">18 hrs</p>
              <p className="text-xs uppercase tracking-[0.15em] text-cream/80">Slow-simmered Dal Makhani</p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Born in a family kitchen, fired in Ahmedabad</h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/80">
              Pind &amp; Tandoor began with a simple promise: never take shortcuts with the classics. We grind whole spices in small batches, ferment Kulcha dough slowly, and finish every seasonal saag with a generous spoon of homemade white makkhan.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              Whether it&apos;s a quick weekday dinner or a weekend family feast, every dish arrives with the unmistakable warmth of a Punjabi hearth.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/about" className="btn-primary">
                Read our story
              </Link>
              <Link to="/contact" className="btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mustard promo ribbon */}
      <section className="bg-mustard/95 px-5 py-6 text-forest-dark">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:px-3 sm:text-left">
          <p className="font-display text-xl font-bold sm:text-2xl">
            Free delivery across Ahmedabad on food orders of ₹600 or more.
          </p>
          <Link to="/menu" className="rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-forest-dark">
            Order takeaway or delivery
          </Link>
        </div>
      </section>

      {/* Branch preview */}
      <section className={wrap}>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Visit us</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Three branches in Ahmedabad</h2>
          </div>
          <Link to="/branches" className="btn-secondary">
            See all branches →
          </Link>
        </div>
        <Branches {...store} onPick={() => go("/menu")} showMaps={false} />
      </section>

      {/* Testimonials */}
      <section className="border-t border-forest/10 bg-sage-soft/45">
        <div className={wrap}>
          <div className="mx-auto max-w-xl text-center">
            <p className="eyebrow justify-center">Guest voices</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Loved across the table</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map(({ quote, who, branch }) => (
              <figure key={who} className="card-heritage flex flex-col justify-between p-6">
                <div>
                  <span className="font-display text-4xl leading-none text-mustard" aria-hidden="true">“</span>
                  <blockquote className="mt-1 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                    {quote}
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-forest/10 pt-4">
                  <p className="font-display text-base font-bold text-forest">{who}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-terracotta">{branch} branch</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
