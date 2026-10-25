import { assetPath } from '../utils/assetPath.js'

// Shows the post's cover image, or a placeholder until one is added.
function PostCover({ post, kind }) {
  if (post.cover) {
    return <img src={assetPath(post.cover)} alt="" />
  }
  return (
    <div className={`post-cover-placeholder post-cover-placeholder--${kind}`} aria-hidden="true">
      {kind === 'tutorials' ? (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 9-3 3 3 3M16 9l3 3-3 3M13.5 6l-3 12" />
        </svg>
      ) : (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
          <path d="m13.5 6.5 4 4" />
        </svg>
      )}
    </div>
  )
}

export default PostCover
