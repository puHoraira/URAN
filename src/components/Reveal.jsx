import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Elements that fade/slide in as they scroll into view, on every page.
const SELECTORS = [
  '.section-header',
  '.section-cta',
  '.research-card',
  '.featured-card',
  '.news-card',
  '.gallery-item',
  '.join-card',
  '.research-filter',
  '.research-area-card',
  '.research-cta-card',
  '.project-card',
  '.timeline-item',
  '.notice-card',
  '.post-card',
  '.post-article',
  '.gallery-page-item',
  '.publication-card',
  '.publications-filter',
  '.publications-empty',
  '.supervisor-card',
  '.student-card',
  '.simple-title',
  '.contact-info-card',
  '.contact-form-card',
  '.project-detail-image',
  '.project-detail-copy',
  '.research-detail-copy',
  '.research-detail-aside',
  '.research-detail-architecture article',
].join(',')

function Reveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const items = Array.from(document.querySelectorAll(SELECTORS))
    if (!('IntersectionObserver' in window)) return undefined

    items.forEach((el) => {
      // Stagger siblings that share a row/grid.
      const siblings = Array.from(el.parentElement?.children ?? []).filter((c) => c.matches(SELECTORS))
      const index = Math.max(0, siblings.indexOf(el))
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`)
      el.classList.add('reveal')
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  return null
}

export default Reveal
