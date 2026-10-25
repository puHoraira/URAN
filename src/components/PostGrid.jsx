import { Link } from 'react-router-dom'
import PostCover from './PostCover.jsx'

// Grid of post cards: cover image (or placeholder) and title.
// Posts may carry their own `kind` and `path` (used for mixed lists such as the home page).
function PostGrid({ posts, kind, path, showKind = false }) {
  return (
    <div className="posts-grid">
      {posts.map((post) => {
        const postKind = post.kind || kind
        const postPath = post.path || path
        return (
          <Link className="post-card" key={`${postKind}-${post.slug}`} to={`${postPath}/${post.slug}`}>
            <div className="post-card__cover">
              <PostCover post={post} kind={postKind} />
              {showKind && (
                <span className="post-card__kind">{postKind === 'tutorials' ? 'Tutorial' : 'Blog'}</span>
              )}
            </div>
            <h2 className="post-card__title">{post.title}</h2>
          </Link>
        )
      })}
    </div>
  )
}

export default PostGrid
