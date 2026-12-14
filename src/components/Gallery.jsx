import { useState, useMemo, useCallback, useEffect, useTransition } from 'react'

import PageHeader from './PageHeader'
import GalleryCard from './GalleryCard'
import Modal from './Modal'
import galleryImages, { galleryCategories } from '../data/galleryData'

import './Gallery.css'

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCategory, setVisibleCategory] = useState('All')
  const [selectedId, setSelectedId] = useState(null)
  const [isPending, startTransition] = useTransition()

  const filtered = useMemo(
    () =>
      visibleCategory === 'All'
        ? galleryImages
        : galleryImages.filter((item) => item.category === visibleCategory),
    [visibleCategory]
  )

  const selectedIndex = filtered.findIndex((item) => item.id === selectedId)
  const selected = selectedIndex >= 0 ? filtered[selectedIndex] : null

  const handleFilter = useCallback((category) => {
    setActiveCategory(category)
    startTransition(() => setVisibleCategory(category))
  }, [])

  const handleClose = useCallback(() => setSelectedId(null), [])

  const step = useCallback(
    (direction) => {
      if (selectedIndex < 0) return
      const next = (selectedIndex + direction + filtered.length) % filtered.length
      setSelectedId(filtered[next].id)
    },
    [filtered, selectedIndex]
  )

  // Personal research: keyboard navigation inside the lightbox
  useEffect(() => {
    if (selectedId === null) return undefined
    const handleKey = (event) => {
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [selectedId, step])

  return (
    <section id="gallery" className="gallery-section">
      <PageHeader
        eyebrow="MY COLLECTION"
        title="Moments &"
        highlight="Memories."
        current="Gallery"
        description="A collection of moments, places, and inspirations captured along the way."
      />

      <div className="filter-bar" role="group" aria-label="Filter photos by category">
        {galleryCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'active' : ''}
            onClick={() => handleFilter(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={`gallery-grid ${isPending ? 'is-pending' : ''}`}>
        {filtered.map((item) => (
          <GalleryCard key={item.id} {...item} onOpen={setSelectedId} />
        ))}
      </div>

      <Modal isOpen={selected !== null} onClose={handleClose} title={selected?.title} wide>
        {selected && (
          <>
            <img
              className="lightbox-image"
              src={selected.src}
              alt={selected.alt}
              width="800"
              height="600"
            />
            <p>{selected.caption}</p>

            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
                ← Prev
              </button>
              <span>
                {selectedIndex + 1} / {filtered.length}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next photo">
                Next →
              </button>
            </div>
          </>
        )}
      </Modal>
    </section>
  )
}

export default Gallery