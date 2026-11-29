import { useState } from 'react'
import PostCard from '../components/PostCard.jsx'
import DiaryGate, { isDiaryUnlocked } from '../components/DiaryGate.jsx'
import { postsFor } from '../data.js'

export default function CategoryPage({ category, navigate }) {
  const [unlocked, setUnlocked] = useState(() => !category.locked || isDiaryUnlocked())

  if (!unlocked) return <DiaryGate onUnlock={() => setUnlocked(true)} />

  return (
    <div className="section">
      <div className="container w-container">
        <div className="post-wrap">
          <div className="wrapper w-dyn-list">
            <div role="list" className="post-grid general-visibility w-dyn-items">
              {postsFor(category).map((p, i) => (
                <PostCard key={i} post={p} navigate={navigate} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
