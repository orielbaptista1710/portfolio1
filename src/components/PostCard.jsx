import Link from './Link.jsx'
import linkOutSvg from './linkOutSvg.js'
import { POST_ROUTE } from '../data.js'

export default function PostCard({ post, navigate }) {
  return (
    <div role="listitem" className="item w-dyn-item">
      <div className="post-card">
        <div className="thumbnail-wrap">
          <Link to={POST_ROUTE} navigate={navigate} className="thumbnail-link w-inline-block">
            <div className="img-mask">
              <img src={post.image} loading="lazy" alt="" className="img" />
            </div>
          </Link>
          <div className="thumb-action-bar">
            <div className="card-count">{post.count && <div className="counter">{post.count}</div>}</div>
            <a
              href={post.url}
              onClick={(e) => e.preventDefault()}
              className="card-link-out w-inline-block"
              aria-label={`Visit ${post.creator}`}
            >
              <div className="link-out-svg w-embed" dangerouslySetInnerHTML={{ __html: linkOutSvg }} />
            </a>
          </div>
        </div>
        <Link to={POST_ROUTE} navigate={navigate} className="card-info w-inline-block">
          <h2 className="ui-12">{post.creator}</h2>
          <div className="ui-12 is--opct-70">{post.category}</div>
        </Link>
      </div>
    </div>
  )
}
