export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header row */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-[#d2241e]">
              Packages &amp; pricing
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.5px] text-[#333] sm:text-4xl">
              Packages &amp; pricing
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#555]">
              Clear, upfront pricing. Final quote may vary slightly by vehicle
              size and condition.
            </p>
          </div>
          <p className="text-xs text-[#6f6f6f]">
            * Larger vehicles and heavily soiled interiors may require custom
            pricing.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-10 md:grid-cols-3">
          {/* Card 1 – Basic Wash */}
          <div className="flex flex-col rounded-[11px] border border-[#d2241e] bg-white p-8 text-left shadow-[0_1.2rem_3.2rem_rgba(0,0,0,0.04)]">
            <h3 className="text-lg font-semibold text-[#d2241e]">Basic Wash</h3>
            <p className="mt-1 text-sm text-[#6f6f6f]">From $60</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-[#555]">
              <li>• Hand wash &amp; dry</li>
              <li>• Wheel &amp; tire clean</li>
              <li>• Basic interior vacuum</li>
              <li>• Windows exterior</li>
            </ul>
            <a
              href="#booking"
              className="mt-6 inline-block rounded-[9px] bg-[#d2241e] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#cf711f]"
            >
              Book Basic
            </a>
          </div>

          {/* Card 2 – Most Popular / Interior Refresh */}
          <div className="relative flex flex-col overflow-hidden rounded-[11px] border border-[#d2241e] bg-white p-8 text-left shadow-[0_2.4rem_4.8rem_rgba(0,0,0,0.08)]">
            {/* Ribbon / label */}
            <span className="absolute right-[-3.5rem] top-8 rotate-45 bg-[#d2241e] px-12 py-1 text-center text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#333]">
              Most popular
            </span>

            <h3 className="text-lg font-semibold text-[#d2241e]">
              Interior Refresh
            </h3>
            <p className="mt-1 text-sm text-[#6f6f6f]">From $120</p>

            <ul className="mt-5 flex-1 space-y-2 text-sm text-[#555]">
              <li>• Full interior vacuum</li>
              <li>• Wipe-down of all surfaces</li>
              <li>• Light stain &amp; spill treatment</li>
              <li>• Interior glass &amp; mirrors</li>
            </ul>

            <a
              href="#booking"
              className="mt-6 inline-block rounded-[9px] bg-[#d2241e] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#cf711f]"
            >
              Book Interior
            </a>
          </div>

          {/* Card 3 – Full Detail */}
          <div className="flex flex-col rounded-[11px] border border-[#d2241e] bg-white p-8 text-left shadow-[0_1.2rem_3.2rem_rgba(0,0,0,0.04)]">
            <h3 className="text-lg font-semibold text-[#d2241e]">
              Full Detail
            </h3>
            <p className="mt-1 text-sm text-[#6f6f6f]">From $200</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-[#555]">
              <li>• Complete interior &amp; exterior detail</li>
              <li>• Clay bar &amp; paint protection (where applicable)</li>
              <li>• Deep focus on stains &amp; odors</li>
              <li>• Ideal for selling or returning a lease</li>
            </ul>
            <a
              href="#booking"
              className="mt-6 inline-block rounded-[9px] bg-[#d2241e] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#cf711f]"
            >
              Book Full Detail
            </a>
          </div>
        </div>

        {/* Optional small note under pricing, Omnifood-style */}
        <p className="mt-10 text-center text-sm text-[#555]">
          Prices include standard mobile service within our coverage area.
          Additional travel fees may apply outside core zones.
        </p>
      </div>
    </section>
  );
}
