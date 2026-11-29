import { useState } from 'react'
import { CATEGORIES, CURATORS, PLACEHOLDER, categoryRoute } from '../data.js'
import Link from './Link.jsx'

export default function BottomNav({ title, navigate }) {
  const [open, setOpen] = useState(null) // null | 'categories' | 'menu'
  const toggle = (name) => setOpen((o) => (o === name ? null : name))
  const inert = (e) => e.preventDefault()

  return (
    <div className="main-nav-wrap">
      <div className="full-nav-wrap">
        <div className="nav-categories" style={{ display: open === 'categories' ? 'block' : 'none' }}>
          <div className="nav-modal-block">
            <div className="wrapper w-dyn-list">
              <div role="list" className="category-nav-list w-dyn-items">
                {CATEGORIES.map((c) => (
                  <div role="listitem" className="item w-dyn-item" key={c.slug}>
                    <Link
                      to={categoryRoute(c.slug)}
                      navigate={(t) => {
                        setOpen(null)
                        navigate(t)
                      }}
                      className="pad is--btn w-inline-block"
                    >
                      <div className="ui-20">{c.name}</div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="nav-modal-wrap" style={{ display: open === 'menu' ? 'flex' : 'none' }}>
          <div className="nav-modal-block bottom-border">
            <div className="nav-about-wrap">
              <div className="pad">
                <div className="wrapper is--width-70 is--marg-bot-8">
                  <p className="p-12">
                    General Purpose<span className="highlight"> is a space sifting the best of the web out of the noise</span>.
                  </p>
                </div>
              </div>
              <div className="pad">
                <div className="ui-12 is--opct-70 is--marg-bot-4">Curated by</div>
                <div className="curators-wrap">
                  <div className="wrapper w-dyn-list">
                    <div role="list" className="curator-list w-dyn-items">
                      {CURATORS.map((c) => (
                        <div role="listitem" className="item w-dyn-item" key={c.name}>
                          <a href="#" onClick={inert} className="curator w-inline-block">
                            <div className="profile-img-mask">
                              <img
                                src={PLACEHOLDER}
                                alt=""
                                className="profile-img"
                                style={{ aspectRatio: '1', objectFit: 'cover' }}
                              />
                            </div>
                            <div className="wrapper">
                              <div className="ui-12">{c.name}</div>
                              <div className="ui-12 is--opct-70">{c.role}</div>
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="curator">
                    <div className="wrapper">
                      <div className="ui-12 is--opct-70">&amp; occassional guests</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="nav-2-col">
            <div className="nav-modal-block">
              <a href="#" onClick={inert} className="pad is--btn w-inline-block">
                <div className="ui-12">Instagram</div>
              </a>
              <a href="#" onClick={inert} className="pad is--btn w-inline-block">
                <div className="ui-12">Newsletter</div>
              </a>
            </div>
            <div className="nav-modal-block">
              <a href="#" onClick={inert} className="pad is--btn w-inline-block">
                <div className="ui-12">Send your gems</div>
              </a>
              <a href="#" onClick={inert} className="pad is--btn w-inline-block">
                <div className="ui-12">General inquiries</div>
              </a>
            </div>
          </div>
        </div>

        <div className="nav-bar">
          <header className="nav-btn" onClick={() => toggle('categories')}>
            <div className="pad is--btn is--cat">
              <div className="ui-12 is--cat">Categories</div>
            </div>
          </header>
          <div className="nav-title-wrap">
            <div className="ui-12 is--txt-centered u-line-clamp-1">{title}</div>
          </div>
          <div className="menu-btn" onClick={() => toggle('menu')} role="button" aria-label="Menu">
            <div className="dot-wrap">
              <div className="dot-row">
                <div className="menu-dot is--1" />
                <div className="menu-dot is--2" />
              </div>
              <div className="dot-row">
                <div className="menu-dot is--3" />
                <div className="menu-dot is--4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
