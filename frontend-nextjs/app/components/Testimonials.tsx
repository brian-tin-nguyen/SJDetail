export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-gradient-to-br from-slate-900 via-slate-950 to-[#450a0a] grid lg:grid-cols-[55fr_45fr] items-center"
    >
      {/* LEFT: TEXT + TESTIMONIALS */}
      <div className="px-6 md:px-10 lg:px-24 py-14 md:py-20">
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-[#d2241e]">
          Testimonials
        </span>

        <h2 className="mb-12 text-3xl font-bold tracking-[-0.5px] text-[#fff] sm:text-4xl">
          Once you try it, you can&apos;t go back
        </h2>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {[
            {
              img: "dave",
              name: "Dave Bryson",
              text: "Inexpensive, healthy and great-tasting meals, without even having to order manually! It feels truly magical.",
            },
            {
              img: "ben",
              name: "Ben Hadley",
              text: "The AI algorithm is crazy good, it chooses the right meals for me every time. It's amazing not to worry about food anymore!",
            },
            {
              img: "steve",
              name: "Steve Miller",
              text: "Omnifood is a life saver! I just started a company, so there's no time for cooking. I couldn't live without my daily meals now!",
            },
            {
              img: "hannah",
              name: "Hannah Smith",
              text: "I got Omnifood for the whole family, and it frees up so much time! Plus, everything is organic and vegan and without plastic.",
            },
          ].map((t) => (
            <figure key={t.name}>
              <img
                className="mb-3 h-16 w-16 rounded-full"
                src={`/${t.img}.jpg`}
                alt={`Photo of customer ${t.name}`}
              />
              <blockquote className="mb-3 text-lg leading-relaxed text-[#fff]">
                {t.text}
              </blockquote>
              <p className="text-sm text-[#777]">&mdash; {t.name}</p>
            </figure>
          ))}
        </div>
      </div>

      {/* RIGHT: GALLERY */}
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
            <figure
              key={n}
              className="relative aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={`/car${n}.jpg`}
                alt={`Detailing photo ${n}`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
