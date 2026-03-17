export default function HowItWorks() {
  return (
    <section className="bg-white py-24" id="how">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section label + heading (UNCHANGED) */}
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-[#d2241e]">
          How it works
        </span>

        <h2 className="text-3xl font-bold tracking-[-0.5px] text-[#333] sm:text-4xl">
          How mobile detailing works
        </h2>

        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#333]">
          We designed our process to be simple, transparent, and easy to fit
          around your day.
        </p>

        {/* Timeline pills */}
        <div className="mt-12 hidden items-center justify-between gap-6 md:flex">
          {/* left */}
          <div className="inline-flex items-center gap-3">
            <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#111] shadow-sm">
              Day 5
            </span>
          </div>

          {/* line */}
          <div className="h-px flex-1 bg-black/10" />

          {/* mid */}
          <div className="inline-flex items-center gap-3">
            <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#111] shadow-sm">
              Day 15
            </span>
          </div>

          {/* line */}
          <div className="h-px flex-1 bg-black/10" />

          {/* right */}
          <div className="inline-flex items-center gap-3">
            <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-[#111] shadow-sm">
              Day 30
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            {
              day: "Day 5",
              title: "Quick detail start",
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 3H17"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 7H17"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7 11H12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 21H18C19.1046 21 20 20.1046 20 19V5C20 3.89543 19.1046 3 18 3H6C4.89543 3 4 3.89543 4 5V19C4 20.1046 4.89543 21 6 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              ),
              bullets: [
                "First appointment confirmed",
                "Clear plan in place",
                "We arrive with supplies",
              ],
            },
            {
              day: "Day 15",
              title: "Real progress",
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 19V7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M9 19V11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M13 19V5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M17 19V9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 19H20"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              ),
              bullets: [
                "Interior + exterior deep clean",
                "Detailing checklist completed",
                "Key areas polished & protected",
              ],
            },
            {
              day: "Day 30",
              title: "Like-new finish",
              icon: (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              bullets: [
                "Noticeably cleaner & fresher feel",
                "Protected finish (wax/sealant)",
                "Ready to drive with confidence",
              ],
              highlight: true,
            },
          ].map((c) => (
            <div
              key={c.day}
              className={[
                "rounded-2xl border border-black/10 bg-white p-8",
                c.highlight
                  ? "shadow-[0_18px_45px_rgba(0,0,0,0.16)]"
                  : "shadow-[0_14px_35px_rgba(0,0,0,0.06)]",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="text-black/80">{c.icon}</div>
                <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-[#111]">
                  {c.day}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.2px] text-[#111]">
                {c.title}
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-black/60">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/[0.04]">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M20 7L10 17L4 11"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA (like screenshot) */}
        <div className="mt-10 flex justify-center">
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-black px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            Book a Free Strategy Call
          </a>
        </div>
      </div>
    </section>
  );
}
