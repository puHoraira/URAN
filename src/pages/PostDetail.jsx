import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { postKinds, formatDate } from '../data/posts.js'
import { assetPath } from '../utils/assetPath.js'
import PostGrid from '../components/PostGrid.jsx'
import './Posts.css'

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); ignore silently.
    }
  }

  return (
    <div className="post-code">
      <button type="button" className="post-code__copy" onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre><code>{code}</code></pre>
    </div>
  )
}

function PostDetail({ kind }) {
  const { slug } = useParams()
  const config = postKinds[kind]
  const post = config.posts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <section className="section posts-not-found">
        <div className="container">
          <h1>{config.label} not found</h1>
          <p>This {config.label.toLowerCase()} is not available.</p>
          <Link to={config.path} className="btn btn-accent">Back to {config.title}</Link>
        </div>
      </section>
    )
  }

  const others = config.posts.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="posts-header post-detail-header">
        <div className="container post-detail-header__content">
          <Link to={config.path} className="post-detail-back">&larr; {config.title}</Link>
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
          <div className="post-detail-meta">
            <span className="post-detail-badge">{post.level || config.label}</span>
            <span>{post.author}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      <section className="posts-section">
        <div className="container">
          <article className="post-article">
            {post.cover && (
              <div className="post-article__cover">
                <img src={assetPath(post.cover)} alt="" />
              </div>
            )}

            {post.sections.map((section, index) => (
              <section className="post-article__section" key={section.heading || index}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
                {section.list && (
                  <ul>
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.code && <CodeBlock code={section.code} />}
                {section.image && (
                  <figure className="post-figure">
                    <img src={assetPath(section.image.src)} alt={section.image.alt || section.image.caption || ''} loading="lazy" />
                    {section.image.caption && <figcaption>{section.image.caption}</figcaption>}
                  </figure>
                )}
              </section>
            ))}

            <div className="post-article__footer">
              <div className="post-tags">
                {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>

          {others.length > 0 && (
            <div className="post-more">
              <h2>More {config.title.toLowerCase()}</h2>
              <PostGrid posts={others} kind={kind} path={config.path} />
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default PostDetail
