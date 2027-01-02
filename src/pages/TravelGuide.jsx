import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import PageHero from '../components/PageHero'
import DestinationMap from '../components/DestinationMap'
import Button from '../components/Button'
import { ALL_DESTINATIONS } from '../data/destinations'

const TRAVEL_GUIDANCE = [
  {
    title: 'Getting to Jimma',
    body: 'Located roughly 350 kilometers southwest of Addis Ababa, Jimma City is reached by intercity road routes across Oromia or via domestic flights to Jimma Airport (Aba Segud). Confirm current flight or bus schedules directly with carriers before departure.',
  },
  {
    title: 'Visiting the woredas',
    body: 'Towns such as Yebu (Manna), Agaro (Gomma), Seka (Seka Chekorsa), and Sokoru sit along regional corridors radiating out from Jimma City. Rural caves, waterfalls, and mountain trails often require local transport and community guidance.',
  },
  {
    title: 'Getting around',
    body: 'Inside Jimma City, bajaj three-wheelers, city taxis, and walking along modernized corridor sidewalks make moving between landmarks straightforward. Private hire vehicles are helpful for Jiren Hill or multi-woreda day trips.',
  },
  {
    title: 'Where to stay',
    body: 'Jimma City serves as the primary base for lodging, offering city hotels and locally operated guesthouses. Travelers heading to rural woredas typically stay in Jimma or Agaro and arrange day excursions.',
  },
  {
    title: 'Hiring a guide',
    body: 'For forest reserves such as Belete-Gera, Dedo highlands, or rural waterfalls in Gomma and Gera, engaging local community guides improves safety, trail navigation, and respectful cultural exchange.',
  },
  {
    title: 'What to pack',
    body: 'Carry breathable daytime clothing, a warm layer for cool highland evenings, sturdy walking shoes, sun protection, and a light rain jacket—especially outside the drier October–April season.',
  },
  {
    title: 'Staying safe and polite',
    body: 'Verify current road conditions before traveling to remote mountain or waterfall kebeles after heavy rain. Ask politely before photographing people in markets, ceremonies, or private compounds.',
  },
]

const EXAMPLE_JOURNEYS = [
  {
    title: 'Old and new Jimma City',
    area: 'Jimma City',
    summary:
      'Combine morning views at Abba Jifar Palace on Jiren Hill and Jimma Museum with afternoon walks through the Awetu Riverside Park, Coffee Pot Monument, Jimma Creative Hub, and Galma Shanan Gibe Cultural Centre.',
    links: [
      { label: 'Abba Jifar Palace', to: '/destinations/abba-jifar-palace' },
      { label: 'Galma Shanan Gibe', to: '/destinations/galma-shanan-gibe' },
      { label: 'Awetu Riverside', to: '/destinations/awetu-riverside-park' },
    ],
  },
  {
    title: 'Coffee, from farm to monument',
    area: 'Jimma City, Manna & Gomma',
    summary:
      'Trace coffee from shade-grown hillside plots in Manna and Choche to roasting embers and traditional jebena ceremonies, pairing rural farm learning with coffee landmarks in Jimma City.',
    links: [
      { label: 'Jimma Coffee Landscapes', to: '/destinations/jimma-coffee-landscapes' },
      { label: 'Choche Coffee Forest', to: '/destinations/choche-coffee-heritage' },
      { label: 'Coffee Pot Monument', to: '/destinations/coffee-pot-monument' },
    ],
  },
  {
    title: 'Seka waterfalls and forest edge',
    area: 'Seka Chekorsa Woreda',
    summary:
      'Head southwest from Jimma City toward Seka Waterfalls and neighboring Belete-Gera forest edges for fresh highland air, valley views, and community-guided nature walks.',
    links: [
      { label: 'Seka Waterfalls', to: '/destinations/seka-waterfalls' },
      { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
    ],
  },
  {
    title: 'The Gera rainforest',
    area: 'Gera Woreda',
    summary:
      'Explore the Afromontane Belete-Gera rainforest reserve and inquire locally in Chira about visiting Wara Cave, Fincadeda Waterfalls, Amushe Waterfall, and Wallaa mineral waters.',
    links: [
      { label: 'Belete-Gera Forest', to: '/destinations/belete-gera-forest' },
      { label: 'Gera Natural Wonders', to: '/destinations/gera-natural-wonders' },
    ],
  },
  {
    title: 'Gomma’s coffee and waterfalls',
    area: 'Gomma & Agaro',
    summary:
      'Travel northwest via Yebu to Agaro and Gomma’s lush coffee groves, connecting Choche’s wild coffee heritage with Kolombo, Doggajja, and Seemoo waterfalls and the Three Gepha Mountains.',
    links: [
      { label: 'Choche Coffee Heritage', to: '/destinations/choche-coffee-heritage' },
      { label: 'Gomma Waterfalls & Caves', to: '/destinations/gomma-waterfalls-caves' },
    ],
  },
  {
    title: 'The Dedo highlands',
    area: 'Dedo Woreda',
    summary:
      'Best planned during the October–April dry season to explore Dedo’s highland peaks around Qooraa Mountain (3,058 m), Dungee Lake, local waterfalls, and natural caves with local guidance.',
    links: [
      { label: 'Dungee Lake & Dedo', to: '/destinations/dungee-lake-dedo' },
    ],
  },
]

const TRAVEL_FAQS = [
  {
    question: 'Where is Jimma located in Ethiopia?',
    answer:
      'Jimma is located in the Oromia Region of southwestern Ethiopia, roughly 350 kilometers southwest of Addis Ababa, nestled in lush highlands around 1,780 meters above sea level.',
  },
  {
    question: 'Should I visit only Jimma City or the surrounding Jimma Zone?',
    answer:
      'Both offer distinct experiences. Jimma City combines royal monuments like Abba Jifar Palace with modern spaces like Galma Shanan Gibe and Awetu Riverside Park, while surrounding woredas—such as Gomma, Gera, Seka Chekorsa, Dedo, Manna, and Sokoru—feature waterfalls, rainforests, lakes, caves, and shade-grown coffee communities.',
  },
  {
    question: 'When is the best season to explore waterfalls and rural woredas?',
    answer:
      'District tourism guidance (such as Dedo Woreda Administration) highlights October through April as the optimal dry-season window for clearer trails, lake visits, and rural highland travel, while October–January coincides with coffee harvesting.',
  },
  {
    question: 'Are entrance fees, schedules, and exact GPS coordinates listed for every rural site?',
    answer:
      'Not yet. Where entrance fees, opening hours, or exact trailhead GPS coordinates have not been officially verified, Visit Jimma marks them clearly as needing local confirmation rather than publishing unverified numbers.',
  },
]

function TravelGuide() {
  return (
    <>
      <PageHero
        title="Travel guide"
        description="How to reach Jimma, get around, and combine the city with a day or two in the hills."
        image="/images/welcome-sign.jpg"
        imageAlt="Tall yellow letters that read Welcome to Jimma"
        breadcrumbs={[{ label: 'Travel guide' }]}
        actions={<Button href="#trips">See suggested trips</Button>}
      />

      <section className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <h2 className="t-section lg:col-span-4">The practical part</h2>
        <dl className="lg:col-span-8">
          {TRAVEL_GUIDANCE.map((item) => (
            <div key={item.title} className="grid gap-x-10 gap-y-2 border-b border-line py-7 first:border-t md:grid-cols-[2fr_3fr]">
              <dt className="t-item font-display">{item.title}</dt>
              <dd className="leading-relaxed text-muted">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="trips" className="bg-mist">
        <div className="wrap section">
          <h2 className="t-section">Six trips to consider</h2>
          <p className="t-lead mt-5 max-w-[56ch] text-muted">
            Rural roads change with the weather, so check travel times locally before you set out.
          </p>
          <div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
            {EXAMPLE_JOURNEYS.map((trip) => (
              <article key={trip.title}>
                <h3 className="text-[clamp(1.625rem,2.6vw,2.375rem)] leading-tight">{trip.title}</h3>
                <p className="mt-1.5 text-muted">{trip.area}</p>
                <p className="t-body mt-4 max-w-[60ch]">{trip.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {trip.links.map((link) => (
                    <li key={link.to}><Link to={link.to} viewTransition className="link">{link.label}</Link></li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="t-section mb-8">Get your bearings</h2>
        <DestinationMap destinations={ALL_DESTINATIONS} zoom={9} />
      </section>

      <section className="wrap grid gap-x-16 gap-y-10 pb-[clamp(5rem,10vw,9.5rem)] lg:grid-cols-12">
        <h2 className="t-section lg:col-span-4">Questions people ask</h2>
        <div className="border-t border-line lg:col-span-8">
          {TRAVEL_FAQS.map((faq, index) => (
            <details key={faq.question} name="faq" open={index === 0} className="border-b border-line">
              <summary className="flex items-center justify-between gap-6 py-6 transition-colors hover:text-cherry">
                <h3 className="t-item">{faq.question}</h3>
                <Plus className="turn size-6 shrink-0" aria-hidden="true" />
              </summary>
              <p className="t-body max-w-[68ch] pb-8 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}

export default TravelGuide
