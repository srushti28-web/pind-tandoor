import { useNavigate } from "react-router";
import { Branches, wrap } from "../shared";

export default function BranchesPage(store) {
  const go = useNavigate();

  return (
    <div className={wrap}>
      <div className="mb-10 max-w-2xl">
        <p className="eyebrow">Ahmedabad Locations</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Our Three Branches</h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/80">
          Choose the kitchen closest to you to check live dish availability, browse local pricing, and place your takeaway or delivery order.
        </p>
      </div>

      <Branches {...store} onPick={() => go("/menu")} showMaps={true} />

      <div className="mt-12 rounded-2xl border border-forest/12 bg-sage-soft/50 p-6 sm:p-8">
        <h2 className="text-2xl text-forest">Private dining &amp; family feasts</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
          Planning a birthday, anniversary, or corporate lunch in Ahmedabad? Call any of our three branches directly and our kitchen team will prepare a custom Punjabi thali spread.
        </p>
      </div>
    </div>
  );
}
