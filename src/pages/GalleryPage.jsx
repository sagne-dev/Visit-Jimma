import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import Chips from '../components/Chips'
import ImageLightbox from '../components/ImageLightbox'
import Button from '../components/Button'
import { useLightbox } from '../hooks/useLightbox'
import { FULL_GALLERY_ITEMS, GALLERY_CATEGORIES } from '../data/gallery'
import { IMAGE_SOURCES } from '../data/imageSources'

function GalleryPage() {
  const [category, setCategory] = useState('All')
  const items = useMemo(
    () => FULL_GALLERY_ITEMS.filter((item) => category === 'All' || item.categories.includes(category)),
    [category],
  )
  const lightbox = useLightbox(items)

  return (
    <>
      <PageHero
        title="Gallery"
        description="Streets, markets, coffee and hills. Select a photo to see it larger and read who took it."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="wrap section-tight">
        <Chips label="Photo category" options={GALLERY_CATEGORIES} value={category} onChange={setCategory} />
        {items.length > 0 ? (
          <ul className="mt-12 columns-1 gap-8 sm:columns-2 lg:columns-3">
            {items.map((item, index) => (
              <li key={item.id} className="mb-10 break-inside-avoid">
                <button type="button" onClick={() => lightbox.open(index)} className="group block w-full text-left">
                  <span className="photo block">
                    <img src={item.src} alt={item.alt} loading="lazy" className="h-auto! transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]" />
                  </span>
                  <span className="mt-3 block font-semibold">{item.title}</span>
                  <span className="block text-[0.9375rem] text-muted">{item.location}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-16">
            <h2 className="t-section">No photos in this category yet</h2>
            <p className="t-body mt-4 max-w-[56ch] text-muted">
              We only show photographs taken here, and none in this category are
              cleared for publication yet. If you have one to share, write to us.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => setCategory('All')}>Show all photos</Button>
              <Button variant="outline" to="/contact">Contact us</Button>
            </div>
          </div>
        )}
      </section>

      <section id="credits" className="wrap section-tight">
        <h2 className="t-section">Photo credits</h2>
        <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Photo credits table">
          <table className="w-full min-w-[40rem] text-left">
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="py-3 pr-6 font-semibold">Photo</th>
                <th scope="col" className="py-3 pr-6 font-semibold">Creator</th>
                <th scope="col" className="py-3 pr-6 font-semibold">License</th>
                <th scope="col" className="py-3 font-semibold">Source</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(IMAGE_SOURCES).map((entry) => (
                <tr key={entry.filename} className="border-b border-line text-muted">
                  <td className="py-3 pr-6 text-ink">{entry.destinationName}</td>
                  <td className="py-3 pr-6">{entry.attribution}</td>
                  <td className="py-3 pr-6">{entry.license}</td>
                  <td className="py-3">
                    {entry.sourceUrl.startsWith('http') ? (
                      <a href={entry.sourceUrl} target="_blank" rel="noreferrer" className="link text-ink" aria-label={`Wikimedia Commons: ${entry.destinationName}`}>Wikimedia Commons</a>
                    ) : (
                      entry.sourceUrl === 'Homepage film' ? 'Homepage film' : 'Made for this site'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <ImageLightbox {...lightbox.props} />
    </>
  )
}

export default GalleryPage
