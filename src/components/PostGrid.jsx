import { Link } from 'react-router-dom'
import PostCover from './PostCover.jsx'

// Grid of post cards: cover image (or placeholder) and title.
function PostGrid({ posts, kind, path }) {
  return (
    <div className="posts-grid">
      {posts.map((post) => (
        <Link className="post-card" key={post.slug} to={`${path}/${post.slug}`}>
          <div className="post-card__cover">
            <PostCover post={post} kind={kind} />
          </div>
          <h2 className="post-card__title">{post.title}</h2>
        </Link>
      ))}
    </div>
  )
}

export default PostGrid
