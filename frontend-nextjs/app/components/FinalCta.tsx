export default function Pricing() {
  return (
    <section className="bg-[#02040F] py-24 text-center">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-3xl font-bold tracking-[-0.5px] text-white sm:text-4xl">
          Ready for your car to feel brand new?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
          Book a mobile detail in under 2 minutes. We'll handle the soap, water,
          and shine. You just enjoy the drive.
        </p>

        <a
          href="#booking"
          className="mt-10 inline-block rounded-[9px] bg-[#d2241e] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#fff] hover:text-[#45260a]"
        >
          Book your detail
        </a>
      </div>
    </section>
  );
}
