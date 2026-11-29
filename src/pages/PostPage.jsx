import PostCard from '../components/PostCard.jsx'
import Link from '../components/Link.jsx'
import { CATEGORIES, postsFor, JOY_POST as P, categoryRoute } from '../data.js'

export default function PostPage({ navigate }) {
  const cat = CATEGORIES.find((c) => c.slug === P.categorySlug)
  const CATEGORY_ROUTE = categoryRoute(cat.slug)
  const related = postsFor(cat).filter((p) => p.creator !== P.creator)
  const inert = (e) => e.preventDefault()

  return (
    <>
      <div className="section">
        <div>
          <div className="flex-sticky-sec">
            <div className="sticky-wrapper">
              <div className="post-general-info">
                <div className="title-wrap">
                  <div className="wrapper">
                    <h1 className="ui-24">{P.title}</h1>
                  </div>
                  <div className="creator-wrap">
                    <div className="ui-24 is--opct-70">by</div>
                    <a href="#" onClick={inert} className="link-block w-inline-block">
                      <div className="ui-24">{P.creator}</div>
                    </a>
                  </div>
                </div>
                <div className="data-wrapper">
                  <div className="ui-12 is--opct-70">Category</div>
                  <Link to={CATEGORY_ROUTE} navigate={navigate} className="link-block w-inline-block">
                    <div className="ui-12">{P.category}</div>
                  </Link>
                </div>
                <div className="data-wrapper">
                  <div className="ui-12 is--opct-70">Tags</div>
                  <div className="wrapper w-dyn-list">
                    <div role="list" className="tag-list w-dyn-items">
                      {P.tags.map((t) => (
                        <div role="listitem" className="item w-dyn-item" key={t}>
                          <a href="#" onClick={inert} className="link-block w-inline-block">
                            <div className="ui-12">{t}</div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="data-wrapper">
                  <div className="ui-12 is--opct-70">URL</div>
                  <a href="#" onClick={inert} className="link-block w-inline-block">
                    <div className="ui-12 u-line-clamp-1 is--project-url">yourportfolio.com</div>
                  </a>
                </div>
                <div className="data-wrapper">
                  <div className="ui-12 is--opct-70">Posted on </div>
                  <div className="ui-12">{P.postedOn}</div>
                </div>
                <div className="data-wrapper">
                  <div className="ui-12 is--opct-70">Shared by</div>
                  <div className="wrapper w-dyn-list">
                    <div role="list" className="curator-list w-dyn-items">
                      <div role="listitem" className="item w-dyn-item">
                        <a href="#" onClick={inert} className="link-block w-inline-block">
                          <div className="ui-12">{P.sharedBy}</div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="content-wrap">
              <div className="wrapper">
                <div className="wrapper w-dyn-list">
                  <div role="list" className="img-list w-dyn-items">
                    {P.images.map((src, i) => (
                      <div role="listitem" className="item w-dyn-item w-dyn-repeater-item" key={i}>
                        <img src={src} loading="lazy" alt="" className="img" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div>
          <div className="divider" />
          <div className="flex-horizontal is--marg-bot-16">
            <div className="wrapper" />
            <div className="wrapper">
              <Link to={CATEGORY_ROUTE} navigate={navigate} className="link-block w-inline-block">
                <div className="ui-20 is--opct-70">View all</div>
              </Link>
            </div>
          </div>
          <div className="wrapper w-dyn-list">
            <div role="list" className="post-grid _1440 w-dyn-items">
              {related.map((p, i) => (
                <PostCard key={i} post={p} navigate={navigate} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
