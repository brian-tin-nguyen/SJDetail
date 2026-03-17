export default function Services() {
  return (
    <section className="bg-[#02040F] py-24" id="services">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-[#d2241e]">
            Services
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-[-0.5px] text-white sm:text-4xl">
            Interior, exterior, and full detail services
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80">
            From quick maintenance washes to deep interior restorations, choose
            the level of clean that fits your car and your schedule.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="overflow-hidden rounded-[11px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
            {/* Image fills top */}
            <img
              src="/exterior.jpg"
              alt="Exterior Detailing"
              className="h-48 w-full object-cover rounded-t-[11px]"
            />

            <div className="px-8 py-6">
              <h3 className="mb-3 text-xl font-semibold text-[#333]">
                Exterior Detailing
              </h3>

              <p className="leading-relaxed text-[#555]">
                Hand wash, wheel and tire care, and protection for your paint so
                your car shines on every drive.
              </p>

              <ul className="mt-4 space-y-1 text-sm text-[#555]">
                <li>• Hand wash & dry</li>
                <li>• Wheel & tire cleaning</li>
                <li>• Wax or sealant (select packages)</li>
              </ul>
            </div>
          </div>

          {/* Card 2 */}
          <div className="overflow-hidden rounded-[11px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
            {/* Image fills top */}
            <img
              src="/interior.jpg"
              alt="Exterior Detailing"
              className="h-48 w-full object-cover rounded-t-[11px]"
            />

            <div className="px-8 py-6">
              <h3 className="mb-3 text-xl font-semibold text-[#333]">
                Interior Detailing
              </h3>

              <p className="leading-relaxed text-[#555]">
                Hand wash, wheel and tire care, and protection for your paint so
                your car shines on every drive.
              </p>

              <ul className="mt-4 space-y-1 text-sm text-[#555]">
                <li>• Hand wash & dry</li>
                <li>• Wheel & tire cleaning</li>
                <li>• Wax or sealant (select packages)</li>
              </ul>
            </div>
          </div>

          {/* Card 3 */}
          <div className="overflow-hidden rounded-[11px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.06)]">
            {/* Image fills top */}
            <img
              src="/full.jpg"
              alt="Exterior Detailing"
              className="h-48 w-full object-cover rounded-t-[11px]"
            />

            <div className="px-8 py-6">
              <h3 className="mb-3 text-xl font-semibold text-[#333]">
                Full Detail &amp; Add-ons
              </h3>

              <p className="leading-relaxed text-[#555]">
                Hand wash, wheel and tire care, and protection for your paint so
                your car shines on every drive.
              </p>

              <ul className="mt-4 space-y-1 text-sm text-[#555]">
                <li>• Hand wash & dry</li>
                <li>• Wheel & tire cleaning</li>
                <li>• Wax or sealant (select packages)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
