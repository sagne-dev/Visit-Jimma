import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import DestinationVisual from '../components/DestinationVisual'
import Chips from '../components/Chips'
import Button from '../components/Button'
import { ALL_EXPERIENCES } from '../data/experiences'
import { ALL_DESTINATIONS } from '../data/destinations'

const CATEGORIES = ['All', ...new Set(ALL_EXPERIENCES.map((item) => item.category))]

function Experiences() {
  const [category, setCategory] = useState('All')
  const visible = ALL_EXPERIENCES.filter((item) => category === 'All' || item.category === category)

  return (
    <>
      <PageHero
        title="Things to do"
        description="Walk a coffee farm, sit through three rounds of a coffee ceremony, or spend a day looking for waterfalls."
        image="/images/jebena-and-cups.jpg"
        imageAlt="A black jebena among white coffee cups on carved round tables"
        focus="50% 30%"
        breadcrumbs={[{ label: 'Experiences' }]}
        actions={<Button to="/travel-guide">Suggested trips</Button>}
      />
      <section className="wrap section-tight">
        <Chips label="Kind of experience" options={CATEGORIES} value={category} onChange={setCategory} />
        <div className="mt-12 grid gap-x-12 gap-y-16 md:grid-cols-2 lg:gap-y-24">
          {visible.map((item) => {
            const places = item.relatedSlugs.map((slug) => ALL_DESTINATIONS.find((d) => d.slug === slug)).filter(Boolean)
            return (
              <article key={item.id}>
                <div className="photo aspect-[3/2]">
                  <DestinationVisual image={item.image} alt={item.alt} seed={item.id} />
                </div>
                <h2 className="mt-6 text-[clamp(1.625rem,2.6vw,2.375rem)] leading-tight">{item.title}</h2>
                <p className="t-body mt-3 max-w-[60ch] text-muted">{item.description}</p>
                <p className="mt-4 max-w-[60ch] leading-loose">
                  Where:{' '}
                  {places.map((place, index) => (
                    <span key={place.slug}>
                      {index > 0 && ', '}
                      <Link to={`/destinations/${place.slug}`} viewTransition className="link">{place.name}</Link>
                    </span>
                  ))}
                </p>
              </article>
            )
          })}
        </div>
      </section>
    </>
  )
}

export default Experiences
