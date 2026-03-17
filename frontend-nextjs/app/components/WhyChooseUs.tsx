export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:gap-16">
        {/* LEFT: Heading + intro + links */}
        <div className="max-w-xl">
          <p className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-[#d2241e]">
            Why SJDetail?
          </p>

          <h2 className="text-4xl font-semibold tracking-tight text-[#1f2933] sm:text-5xl">
            The SJDetail Difference
          </h2>

          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-[#4b5563] sm:text-lg">
            For busy drivers who care about their car, but not about waiting
            rooms. We bring professional mobile detailing to your driveway so
            you can keep your car looking sharp, without losing hours out of
            your day.
          </p>

          {/* Optional: adds purpose to empty space + improves balance */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-xl bg-[#d2241e] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              View packages
            </a>
          </div>
        </div>

        {/* RIGHT: 4 reasons in 2x2 grid with dividers */}
        <div className="flex-1">
          <div className="grid gap-10 border-t border-[#e5e7eb] pt-8 md:grid-cols-2 md:border-t-0 md:pt-0 md:pl-10 md:border-l md:border-[#e5e7eb]">
            {/* Column 1 */}
            <div className="space-y-10">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div className="mt-1 flex h-16 w-16 items-center justify-center rounded-full bg-[#ffffff]">
                  <img
                    src="/transport.svg"
                    alt="car icon"
                    className="h-12 w-12"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#111827]">
                    We come to you
                  </h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    Home, office, or apartment parking. No waiting rooms or
                    shuttle rides.
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#e5e7eb]" />

              {/* Item 2 */}
              <div className="flex gap-4">
                <div className="mt-1 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff]">
                  <img src="/eco.svg" alt="car icon" className="h-12 w-12" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#111827]">
                    Eco-friendly products
                  </h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    Safe for kids, pets, and modern paint finishes, with low
                    water use.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-10">
              {/* Item 3 */}
              <div className="flex gap-4">
                <div className="mt-1 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff]">
                  <img src="/deep.svg" alt="car icon" className="h-12 w-12" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#111827]">
                    Deep interior cleaning
                  </h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    Pet hair, spills, and odors handled with care and attention
                    to detail.
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#e5e7eb]" />

              {/* Item 4 */}
              <div className="flex gap-4">
                <div className="mt-1 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff]">
                  <img
                    src="/verified.svg"
                    alt="car icon"
                    className="h-12 w-12"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#111827]">
                    Fully insured service
                  </h3>
                  <p className="mt-2 text-sm text-[#4b5563]">
                    Local, professional, and fully insured for your peace of
                    mind.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
