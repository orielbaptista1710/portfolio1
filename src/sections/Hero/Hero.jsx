import './hero.css'
import Magnet from './Magnet.jsx'
import { magnets, letters } from './magnets.js'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="fridge">
        {magnets.map((m) => (
          <Magnet key={m.id} m={m} />
        ))}
        {letters.map((m) => (
          <Magnet key={m.id} m={m} />
        ))}
      </div>
    </section>
  )
}
