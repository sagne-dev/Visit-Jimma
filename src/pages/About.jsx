import PageHero from '../components/PageHero'
import Button from '../components/Button'

const PRINCIPLES = [
  ['The whole zone', 'We cover the city and the woredas around it, among them Seka Chekorsa, Gera, Gomma, Agaro, Dedo, Manna, Sokoru, Limu, Setema and Sigmo.'],
  ['Culture with care', 'We write about Oromo traditions, the five Gibe kingdoms and today’s creative spaces accurately and with respect.'],
  ['Tourism that helps', 'We point visitors to coffee cooperatives, community forest projects in Belete-Gera, local artisans and small-town hosts.'],
  ['Only what we can check', 'We separate what is verified from what still needs local confirmation. We don’t invent prices, opening hours, schedules or photographs.'],
]

function About() {
  return (
    <>
      <PageHero
        title="About Visit Jimma"
        description="An independent guide that helps visitors, from Ethiopia and abroad, get to know Jimma City and the whole Jimma Zone."
        image="/images/jimma-skyline.jpg"
        imageAlt="Jimma’s rooftops and green hills beyond a row of ornate street lamps"
        breadcrumbs={[{ label: 'About' }]}
      />

      <section className="wrap section">
        <p className="max-w-[26em] font-display text-[clamp(1.625rem,3.2vw,3rem)] leading-[1.18]">
          Jimma is often summed up by one or two famous sites. The region also
          has waterfalls, caves, lakes, rainforest and wild coffee, across more
          than twenty woredas. We want one place where you can find all of it.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/jimma-city">Jimma City</Button>
          <Button variant="outline" to="/jimma-zone">Jimma Zone</Button>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="t-section lg:col-span-4">How we work</h2>
          <dl className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8">
            {PRINCIPLES.map(([title, body]) => (
              <div key={title}>
                <dt className="t-item font-display">{title}</dt>
                <dd className="mt-2.5 leading-relaxed text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section-tight">
        <h2 className="t-item">We are not a government office</h2>
        <p className="t-body mt-3 max-w-[70ch] text-muted">
          Visit Jimma is an independent information project. For official
          announcements, permits and site fees, ask the culture and tourism
          office of Jimma City or the woreda you plan to visit.
        </p>
      </section>
    </>
  )
}

export default About
