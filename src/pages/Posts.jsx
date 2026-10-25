import { postKinds } from '../data/posts.js'
import PostGrid from '../components/PostGrid.jsx'
import './Posts.css'

function Posts({ kind }) {
  const config = postKinds[kind]

  return (
    <>
      <section className="posts-header">
        <div className="container">
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
      </section>

      <section className="posts-section">
        <div className="container">
          {config.posts.length === 0 ? (
            <p className="posts-empty">Nothing here yet.</p>
          ) : (
            <PostGrid posts={config.posts} kind={kind} path={config.path} />
          )}
        </div>
      </section>
    </>
  )
}

export default Posts
