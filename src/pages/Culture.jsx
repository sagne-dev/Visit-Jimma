import PageHero from '../components/PageHero'
import Button from '../components/Button'

const KINGDOMS = [
  ['Jimma', 'Centred on Jiren and known for King Abba Jifar II, regional trade and its palace architecture.'],
  ['Gomma', 'In the western coffee highlands, around today’s Gomma Woreda and Agaro.'],
  ['Gera', 'On the edge of the Belete-Gera forest uplands.'],
  ['Limmu-Ennarea', 'The northern Gibe state, known for its trade links and highland Limu coffee.'],
  ['Gumma', 'Associated with the west of the zone and today’s Gumay Woreda.'],
]

const TRADITIONS = [
  ['Community values', 'Life in Jimma is anchored in Oromo values of mutual respect (safuu), solidarity between neighbours and hospitality toward guests. Seasonal celebrations of gratitude bring generations together.'],
  ['Clothing', 'Handwoven white cotton with bright woven borders is worn at weddings, celebrations and cultural days, with beaded ornaments and woven accessories.'],
  ['Music, poetry and dance', 'Melody, percussion and regional dances accompany harvests, celebrations and storytelling, in the city and in the rural woredas.'],
  ['Shared meals', 'People eat together from shared plates: injera, grain and enset dishes, spiced stews, fresh dairy and forest honey from the surrounding highlands.'],
  ['The coffee ceremony', 'Green beans are washed, roasted over charcoal and brewed in a clay jebena. Guests stay for three rounds, and the talk matters as much as the coffee.'],
  ['Faith', 'Islamic centres of learning, Ethiopian Orthodox Christian communities and other traditions have long lived side by side here.'],
]

function Culture() {
  return (
    <>
      <PageHero
        title="Culture"
        description="Oromo traditions, the history of five kingdoms, and the food, music and coffee that people share today."
        image="/images/coffee-by-waterfall.jpg"
        imageAlt="A carved bench, coffee pot and fresh fruit set out beside a waterfall"
        focus="50% 100%"
        breadcrumbs={[{ label: 'Culture' }]}
      />

      <section className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="t-section">The five Gibe kingdoms</h2>
          <p className="t-body mt-6 max-w-[52ch] text-muted">
            In the 19th century, five Oromo monarchies known together as the
            Shanan Gibe shaped government, trade and craft across the Gibe River
            basin. You can follow their history at Abba Jifar Palace and Jimma
            Museum, and in the five coffee houses of the Galma Shanan Gibe
            Cultural Centre.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/destinations/abba-jifar-palace">Abba Jifar Palace</Button>
            <Button variant="outline" to="/destinations/jimma-museum">Jimma Museum</Button>
            <Button variant="outline" to="/destinations/galma-shanan-gibe">Galma Shanan Gibe</Button>
          </div>
        </div>
        <dl className="lg:col-span-7">
          {KINGDOMS.map(([name, note]) => (
            <div key={name} className="grid gap-x-8 gap-y-1 border-b border-line py-6 first:border-t sm:grid-cols-2 sm:items-baseline">
              <dt className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight">{name}</dt>
              <dd className="leading-relaxed text-muted">{note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-x-10 gap-y-10 md:grid-cols-12">
        <figure className="md:col-span-7">
          <div className="photo aspect-[4/3]"><img src="/images/craft-stall.jpg" alt="Woven discs, postcards and a carved giraffe on the shelves of a craft stall" loading="lazy" /></div>
          <figcaption className="mt-3 text-muted">Basketry and carvings on a craft stall</figcaption>
        </figure>
        <figure className="md:col-span-5 md:self-end">
          <div className="photo aspect-[4/5]"><img src="/images/coffee-pouring.jpg" alt="Coffee pouring from a jebena beside smoking charcoal" loading="lazy" /></div>
          <figcaption className="mt-3 text-muted">Pouring coffee for guests</figcaption>
        </figure>
      </section>

      <section className="wrap section">
        <h2 className="t-section">Living traditions</h2>
        <dl className="mt-12 grid gap-x-14 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {TRADITIONS.map(([title, body]) => (
            <div key={title}>
              <dt className="t-item font-display">{title}</dt>
              <dd className="mt-3 leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

export default Culture
