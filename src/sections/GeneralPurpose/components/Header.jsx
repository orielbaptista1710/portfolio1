import logoSvg from './logoSvg.js'

export default function Header() {
  return (
    <div className="header-nav">
      <div className="container w-container">
        <div className="header-pad">
          <div className="flex-horizontal is--flex-hor-center">
            <div className="brand-wrap">
              <a href="/" className="logo-wrapper w-inline-block" onClick={(e) => e.preventDefault()}>
                <div className="gp-logo w-embed" dangerouslySetInnerHTML={{ __html: logoSvg }} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
