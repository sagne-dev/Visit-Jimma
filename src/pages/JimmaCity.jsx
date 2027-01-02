import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import DestinationCard from '../components/DestinationCard'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const CITY = ALL_DESTINATIONS.filter((d) => d.scope === 'Jimma City')
const pick = (...slugs) => slugs.map((slug) => CITY.find((d) => d.slug === slug))

const HISTORIC = pick('abba-jifar-palace', 'jimma-museum', 'jimma-central-market').map((d) =>
  d.slug === 'abba-jifar-palace'
    ? { ...d, image: '/images/abba-jifar-doorway.jpg', alt: 'Green hills seen through a dark timber doorway at Abba Jifar Palace' }
    : d,
)
const MODERN = pick(
  'galma-shanan-gibe',
  'awetu-riverside-park',
  'jimma-creative-hub',
  'jimma-city-corridor',
  'coffee-cup-plaza',
  'tsehay-abebe-shenen-gibe-square',
)
const COFFEE = pick('coffee-pot-monument', 'coffee-cup-plaza', 'galma-shanan-gibe')
const CITY_CENTER = [7.683, 36.85]

function JimmaCity() {
  return (
    <>
      <PageHero
        title="Jimma City"
        description="An old royal and trading city that is rebuilding its streets. See the palace and the market, then the squares, riverside and cultural centre added since 2024."
        image="/images/corridor-street-day.jpg"
        imageAlt="White arcaded shops and ornate lamps along a street in Jimma"
        breadcrumbs={[{ label: 'Destinations', to: '/destinations' }, { label: 'Jimma City' }]}
        actions={
          <>
            <Button href="#city-map">See the city map</Button>
            <Button variant="outline" to="/jimma-zone">Leave the city</Button>
          </>
        }
      />

      <section className="wrap section">
        <h2 className="t-section">The historic city</h2>
        <p className="t-lead mt-5 max-w-[56ch] text-muted">
          King Abba Jifar II ruled the Kingdom of Jimma from Jiren Hill. His
          palace, the museum and the Merkato trading quarter still tell that story.
        </p>
        <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {HISTORIC.map((d) => <DestinationCard key={d.slug} destination={d} />)}
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="t-section">The new city</h2>
              <p className="t-lead mt-5 max-w-[44ch] text-muted">
                Wider pavements, a restored riverside and a 20-hectare cultural
                centre have opened in the last few years. We don’t use old
                photographs to show new places, so most of these have none yet.
              </p>
            </div>
          </div>
          <ul className="lg:col-span-8">
            {MODERN.map((d) => (
              <li key={d.slug} className="border-b border-ink/20 first:border-t">
                <Link to={`/destinations/${d.slug}`} viewTransition className="block py-7 transition-colors hover:text-cherry">
                  <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight">{d.name}</h3>
                  <p className="mt-2 max-w-[66ch] leading-relaxed text-muted">{d.shortDescription}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-cherry text-white">
        <div className="wrap section">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="t-section max-w-[16ch]">A city that builds monuments to coffee</h2>
            <Button variant="light" to="/experiences">Coffee experiences</Button>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {COFFEE.map((d) => (
              <div key={d.slug}>
                <h3 className="t-item"><Link to={`/destinations/${d.slug}`} viewTransition className="underline decoration-1 underline-offset-[0.2em] hover:decoration-2">{d.name}</Link></h3>
                <p className="mt-3 leading-relaxed text-blush">{d.shortDescription}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="photo aspect-[4/3] lg:col-span-7">
          <img src="/images/corridor-street-night.jpg" alt="Strings of light along white arcades at night, with a bajaj at the kerb" loading="lazy" />
        </div>
        <div className="lg:col-span-5">
          <h2 className="t-section">Everyday Jimma</h2>
          <p className="t-lead mt-5 max-w-[46ch] text-muted">
            Mornings belong to the spice and produce traders in Merkato. For
            quiet, go to Lake Boye or walk the university grounds. Evenings end
            with coffee among neighbours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="outline" to="/destinations/lake-boye">Lake Boye</Button>
            <Button variant="outline" to="/destinations/jimma-university-campus">University grounds</Button>
          </div>
        </div>
      </section>

      <section id="city-map" className="wrap pb-[clamp(5rem,10vw,9.5rem)]">
        <h2 className="t-section mb-8">Find your way around</h2>
        <DestinationMap destinations={CITY} center={CITY_CENTER} zoom={14} />
      </section>
    </>
  )
}

export default JimmaCity
