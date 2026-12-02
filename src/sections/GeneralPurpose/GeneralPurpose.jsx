import { useEffect, useState, useCallback, useRef } from 'react'
import Header from './components/Header.jsx'
import BottomNav from './components/BottomNav.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import PostPage from './pages/PostPage.jsx'
import { CATEGORIES, DEFAULT_CATEGORY, categoryRoute, POST_ROUTE } from './data.js'

// Tiny two-route router: no library, no extra navigation.
const normalize = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

export default function GeneralPurpose() {
  const [path, setPath] = useState(() => normalize(window.location.pathname))
  const sectionRef = useRef(null)

  const navigate = useCallback((to) => {
    window.history.pushState({}, '', to)
    setPath(normalize(to))
    // Scroll to the top of this section (not the page), since other sections sit above it.
    sectionRef.current?.scrollIntoView({ block: 'start' })
  }, [])

  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const isPost = path === POST_ROUTE
  const category = CATEGORIES.find((c) => categoryRoute(c.slug) === path)

  useEffect(() => {
    // Any unknown path falls back to the first category.
    if (!isPost && !category) {
      const to = categoryRoute(DEFAULT_CATEGORY.slug)
      window.history.replaceState({}, '', to)
      setPath(to)
    }
    document.title = isPost ? 'Various Objects by Joy' : (category ? category.name : DEFAULT_CATEGORY.name)
  }, [path, isPost, category])

  const current = category || DEFAULT_CATEGORY

  return (
    <section id="general-purpose" ref={sectionRef}>
      <Header />
      {isPost ? <PostPage navigate={navigate} /> : <CategoryPage key={current.slug} category={current} navigate={navigate} />}
      <BottomNav title={isPost ? 'Various Objects' : current.name} navigate={navigate} />
    </section>
  )
}
