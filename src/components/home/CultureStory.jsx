import Button from '../Button'
import { CULTURE_ASPECTS } from '../../data/homepage'

function CultureStory() {
  return (
    <section className="bg-mist">
      <div className="photo h-[60svh] rounded-none md:h-[80svh]">
        <img src="/images/coffee-by-waterfall.jpg" alt="A carved bench, coffee pot and fresh fruit set out beside a waterfall" loading="lazy" className="object-[50%_80%]" />
      </div>
      <div className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="t-section">Oromo culture is part of every day here</h2>
          <p className="t-lead mt-6 max-w-[44ch] text-muted">
            You will meet it in the market, at the table and over coffee long
            before you reach the museum.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/culture">Read about the culture</Button>
          </div>
        </div>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
          {CULTURE_ASPECTS.map((aspect) => (
            <div key={aspect.title}>
              <dt className="t-item font-display">{aspect.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{aspect.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default CultureStory
