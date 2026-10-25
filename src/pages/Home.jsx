import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import research from '../data/research.js'
import news from '../data/news.js'
import projects from '../data/projects.js'
import { blogs, tutorials } from '../data/posts.js'
import PostGrid from '../components/PostGrid.jsx'
import { assetPath } from '../utils/assetPath.js'
import './Home.css'
import './Posts.css'

const arrowIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const HERO_TITLE = 'Building UAVs that can perceive, decide, and act in the real world.'
const HIGHLIGHT = new Set(['perceive,', 'decide,', 'act'])
const SLIDE_MS = 5000

// Moves a soft highlight under the cursor (used by research cards).
function trackSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

function Home() {
  const heroRef = useRef(null)
  const [activeFlight, setActiveFlight] = useState(0)
  const latestNews = news.slice(0, 3)
  // Newest posts across blog and tutorials, newest first.
  const latestPosts = [
    ...blogs.map((post) => ({ ...post, kind: 'blog', path: '/blog' })),
    ...tutorials.map((post) => ({ ...post, kind: 'tutorials', path: '/tutorials' })),
  ]
    .sort((x, y) => new Date(y.date) - new Date(x.date))
    .slice(0, 6)
  const featuredResearch = research.slice(0, 3)
  const featuredProject = projects[0]
  const flightImages = [
    {
      src: assetPath('/projects/mission-adaptive-uav/outdoor.jpeg'),
      alt: 'URAN UAV during an outdoor flight test',
      label: 'Outdoor flight test',
    },
    {
      src: assetPath('/projects/mission-adaptive-uav/indoor.png'),
      alt: 'URAN UAV during a controlled indoor flight test',
      label: 'Controlled test',
    },
    {
      src: assetPath('/projects/mission-adaptive-uav/platform.jpeg'),
      alt: 'URAN multirotor platform viewed from above',
      label: 'Current platform',
    },
  ]

  // Restart the timer whenever the slide changes (including manual clicks).
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setActiveFlight((current) => (current + 1) % flightImages.length)
    }, SLIDE_MS)

    return () => window.clearTimeout(timeout)
  }, [activeFlight, flightImages.length])

  // Subtle parallax: background and reel follow the cursor.
  function handleHeroMove(event) {
    const hero = heroRef.current
    if (!hero) return
    const rect = hero.getBoundingClientRect()
    hero.style.setProperty('--px', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3))
    hero.style.setProperty('--py', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3))
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section" ref={heroRef} onMouseMove={handleHeroMove}>
        <div className="hero-bg">
          <div className="hero-grid"></div>
          <div className="hero-gradient hero-gradient-1"></div>
          <div className="hero-gradient hero-gradient-2"></div>
          <div className="hero-scan"></div>
        </div>

        <div className="container">
          <div className="hero-content">

            <h1 className="hero-title" aria-label={HERO_TITLE}>
              {HERO_TITLE.split(' ').map((word, index) => (
                <span
                  aria-hidden="true"
                  key={`${word}-${index}`}
                  className={`hero-word${HIGHLIGHT.has(word) ? ' hero-word--accent' : ''}`}
                  style={{ '--i': index }}
                >
                  {word}{' '}
                </span>
              ))}
            </h1>

            <p className="hero-description">
              We develop the ideas, algorithms, and flight systems that make unmanned aerial vehicles more
              capable, adaptable, and dependable across complex environments and real missions.
            </p>

            <div className="hero-tags">
              <span className="tag">Perception</span>
              <span className="tag">Autonomy</span>
              <span className="tag">Embedded intelligence</span>
              <span className="tag">Multi-UAV systems</span>
            </div>

            <div className="hero-actions">
              <Link to="/research" className="btn btn-primary">
                Explore Research
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Meet Our Team
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-flight-reel">
              <div className="hero-flight-reel__images">
                {flightImages.map((image, index) => (
                  <img
                    className={`hero-flight-image${activeFlight === index ? ' hero-flight-image--active' : ''}`}
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                  />
                ))}
              </div>
              <div className="hero-flight-reel__caption">
                <span>Current project</span>
                <strong>{flightImages[activeFlight].label}</strong>
              </div>
              <div className="hero-flight-reel__progress" aria-label="Project images">
                {flightImages.map((image, index) => (
                  <button
                    type="button"
                    key={activeFlight === index ? `${image.src}-active-${activeFlight}` : image.src}
                    className={activeFlight === index ? 'is-active' : ''}
                    aria-label={`Show ${image.label}`}
                    onClick={() => setActiveFlight(index)}
                    style={{ '--slide-ms': `${SLIDE_MS}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Focus */}
      <section className="section research-focus-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">What We Do</span>
            <h2>Research Areas</h2>
            <p className="section-desc">
              From sensing and localization to learning, planning, and control, we study the connected
              technologies that make useful aerial autonomy possible.
            </p>
          </div>

          <div className="research-focus-grid">
            {featuredResearch.map((area, index) => (
              <Link className="research-card" key={area.id} to={`/research/${area.id}`} onMouseMove={trackSpotlight}>
                <div className="research-card-number">{String(index + 1).padStart(2, '0')}</div>
                <div className="research-card-content">
                  <h3>{area.title}</h3>
                  <p>{area.summary}</p>
                </div>
                <div className="research-card-arrow">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7v10"/>
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/research" className="btn-link">
              View All Research Areas
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Current Project */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Project in progress</h2>
          </div>

          <div className="featured-card">
            <div className="featured-content">
              <div className="badge">{featuredProject.status}</div>
              <h3>{featuredProject.title}</h3>
              <p>
                {featuredProject.summary} {featuredProject.description}
              </p>

              <div className="featured-meta">
                <div className="meta-row">
                    <span className="meta-label">Project themes</span>
                  <div className="meta-tags">
                    {featuredProject.themes.map((theme) => <span className="tech-tag" key={theme}>{theme}</span>)}
                  </div>
                </div>
                <div className="meta-row">
                    <span className="meta-label">Next step</span>
                    <span className="meta-value">From modular design to real flight evaluation</span>
                </div>
              </div>

              <Link to="/projects" className="btn-link">
                Explore this project
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>

            <div className="featured-visual">
              <div className="featured-visual-content">
                <img
                  src={assetPath('/projects/mission-adaptive-uav/platform.jpeg')}
                  alt="Current URAN multirotor platform"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="section news-section">
        <div className="container">
          <div className="section-header">
            <h2>News & Activities</h2>
          </div>

          <div className="news-grid">
            {latestNews.map((item) => (
              <article className="news-card" key={item.title}>
                <div className="news-date">
                  {new Date(item.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
                <div className="news-type">{item.type}</div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>

          <div className="section-cta">
            <Link to="/news" className="btn-link">
              View All News
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Learn: latest blog posts and tutorials in one grid */}
      <section className="section learn-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Learn with us</span>
            <h2>Blog &amp; Tutorials</h2>
            <p className="section-desc">
              Ideas from our research and hands-on guides to the tools behind intelligent drones.
            </p>
          </div>

          <PostGrid posts={latestPosts} showKind />

          <div className="learn-links">
            <Link to="/blog" className="btn-link">All blog posts {arrowIcon}</Link>
            <Link to="/tutorials" className="btn-link">All tutorials {arrowIcon}</Link>
          </div>
        </div>
      </section>

      {/* Flight Gallery */}
      <section className="section gallery-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">In the field</span>
            <h2>Flight Gallery</h2>
            <p className="section-desc">
              A glimpse of the aircraft and test environments behind our current UAV work.
            </p>
          </div>

          <div className="gallery-grid">
            <figure className="gallery-item gallery-item--wide">
              <img src={assetPath('/projects/mission-adaptive-uav/outdoor.jpeg')} alt="URAN UAV during an outdoor flight test" />
              <figcaption>Outdoor flight test</figcaption>
            </figure>
            <figure className="gallery-item">
              <img src={assetPath('/projects/mission-adaptive-uav/indoor.png')} alt="URAN UAV during a controlled indoor test" />
              <figcaption>Controlled test environment</figcaption>
            </figure>
            <figure className="gallery-item">
              <img className="gallery-item__platform" src={assetPath('/projects/mission-adaptive-uav/platform.jpeg')} alt="URAN multirotor platform viewed from above" />
              <figcaption>Current multirotor platform</figcaption>
            </figure>
          </div>

          <div className="section-cta">
            <Link to="/projects/mission-adaptive-uav" className="btn-link">
              View the project details
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="section join-section">
        <div className="container">
          <div className="join-card">
            <div className="join-content">
              <h2>Work With Us</h2>
              <p>
                Interested in UAV autonomy, robotics, or AI? We are open to conversations with students,
                researchers, and collaborators who want to work on meaningful aerial systems.
              </p>
            </div>
            <Link to="/contact" className="btn btn-accent">
              Contact Us
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
