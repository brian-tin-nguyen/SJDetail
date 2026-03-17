export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat pt-[4.8rem] pb-[9.6rem] px-0 md:py-16 lg:py-24"
      style={{ backgroundImage: "url('/hero.jpg')" }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:px-8 lg:gap-24">
        {/* LEFT: TEXT BOX */}
        <div>
          <h1 className="mb-8 text-4xl font-bold leading-[1.05] tracking-[-0.5px] text-[#ffffff] sm:text-5xl lg:text-[3.25rem]">
            Premium mobile detailing built for the pace of modern life
          </h1>

          <p className="mb-12 text-lg leading-relaxed text-[#ffffff] sm:text-xl">
            Our expert technicians come to your home or office with pro-grade
            tools and eco-friendly products. Book in minutes, stay updated
            digitally, and return to a car that feels brand-new—without losing
            your day.
          </p>

          {/* BUTTONS (btn, btn--full, btn--outline, margin-right-sm) */}
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <a
              href="#"
              className="inline-block rounded-[9px] bg-[#d2241e] px-8 py-3 text-lg font-semibold text-white transition hover:bg-[#cf711f]"
            >
              Book appointment
            </a>
            <a
              href="#"
              className="inline-block rounded-[9px] bg-white px-8 py-3 text-lg font-semibold text-[#555] shadow-[inset_0_0_0_3px_#fff] transition hover:bg-[#fdf2e9]"
            >
              Check availability
            </a>
          </div>
        </div>

        {/* RIGHT: IMAGE BOX */}
        <div className="flex justify-center lg:justify-end">
          <div className="  relative mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-black/50 backdrop-blur-xl p-8 md:p-10 shadow-xl shadow-black/40">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#d2241e]">
              Next Available
            </div>

            <p className="text-3xl font-semibold text-slate-50">
              Book your detail
              <span className="mt-1 block text-base font-normal text-slate-300">
                Choose a package and time in minutes. No phone tag.
              </span>
            </p>

            <div className="mt-4 space-y-1 text-sm text-slate-300">
              <p>• Mobile interior &amp; exterior detailing</p>
              <p>• We bring pro-grade products &amp; tools</p>
              <p>• Online bookings, confirmations &amp; reminders</p>
            </div>

            <div className="mt-6">
              <a
                href="#booking"
                className="block w-full rounded-[11px] bg-[#d2241e] px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-[#b71c1a]"
              >
                View booking times
              </a>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Calendly &amp; online payments coming soon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
