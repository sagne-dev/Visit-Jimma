import Button from '../Button'

/** Closing image. The greeting is "welcome" in Afaan Oromo. */
function Farewell() {
  return (
    <section className="on-dark relative flex min-h-[92svh] items-end overflow-hidden bg-ink text-white">
      <img
        src="/images/avenue-night.jpg"
        alt="Shops and balconies lit up along a curving avenue at night"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 via-45% to-transparent" />
      <div className="wrap relative pb-16 pt-40 md:pb-20">
        <h2 lang="om" className="text-[clamp(2.75rem,8.6vw,9rem)] leading-[0.98] tracking-[-0.025em]">Baga nagaan dhuftan</h2>
        <div className="mt-8 flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <p className="t-lead max-w-[40ch]">That is “welcome” in Afaan Oromo, and you will hear it often.</p>
          <Button variant="light" to="/destinations" className="self-start">Choose where to go</Button>
        </div>
      </div>
    </section>
  )
}

export default Farewell
