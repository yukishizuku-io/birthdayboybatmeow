import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { person } from '../data/siteData.mjs'
import { publicAsset } from '../utils/publicAsset'
import './Flowers.css'

const FLOWER_SCENES = [
  { name: 'Point-line lily', flower: 'lily' },
  { name: 'Rose', flower: 'rose' },
  { name: 'Spider lily', flower: 'spider' },
  { name: 'Sunflower', flower: 'sunflower' },
  { name: 'Lavender', flower: 'lavender' },
  { name: 'Hydrangea', flower: 'hydrangea' },
  { name: 'Mixed bouquet', flower: 'bouquet' },
]

const Flowers = () => {
  const frameRef = useRef(null)
  const swipeStartX = useRef(null)
  const [flowerIndex, setFlowerIndex] = useState(0)
  const [sceneReady, setSceneReady] = useState(false)
  const [status, setStatus] = useState('Loading your flowers...')

  useEffect(() => {
    if (!sceneReady) return

    try {
      const flowerButton = frameRef.current?.contentDocument?.querySelector(
        `[data-flower="${FLOWER_SCENES[flowerIndex].flower}"]`
      )

      if (!flowerButton) {
        throw new Error(`The botanical scene does not contain "${FLOWER_SCENES[flowerIndex].flower}".`)
      }

      flowerButton.click()
      setStatus(`${FLOWER_SCENES[flowerIndex].name} · ${flowerIndex + 1} of ${FLOWER_SCENES.length}`)
    } catch (error) {
      console.error('Could not select the botanical flower:', error)
      setStatus('The flower scene could not be loaded. Please try again.')
    }
  }, [flowerIndex, sceneReady])

  const changeFlower = (direction) => {
    setFlowerIndex((index) => Math.max(0, Math.min(index + direction, FLOWER_SCENES.length - 1)))
  }

  return (
    <main className="flowers-page">
      <div className="flowers-topbar">
        <Link className="flowers-back" to="/">← Back to the birthday cake</Link>
        <span>For {person.name} · {person.birthday}</span>
      </div>

      <section className="flowers-card" aria-labelledby="flowers-title">
        <p className="flowers-kicker">A little surprise, just for you</p>
        <h1 id="flowers-title">Surprise flowers <span>for you</span></h1>
        <p className="flowers-copy">
          A botanical bouquet made just for your birthday. Swipe or use the buttons to see every flower.
        </p>

        <div
          className="flower-stage"
          onPointerDown={(event) => {
            swipeStartX.current = event.clientX
          }}
          onPointerUp={(event) => {
            if (swipeStartX.current === null) return
            const distance = event.clientX - swipeStartX.current
            swipeStartX.current = null
            if (Math.abs(distance) > 45) changeFlower(distance < 0 ? 1 : -1)
          }}
          onPointerCancel={() => {
            swipeStartX.current = null
          }}
        >
          <iframe
            ref={frameRef}
            src={publicAsset('/flower/botanical-point-lines.html')}
            title="Animated botanical birthday flowers"
            onLoad={() => setSceneReady(true)}
          />
        </div>

        <div className="flower-carousel">
          <button type="button" onClick={() => changeFlower(-1)} disabled={flowerIndex === 0}>Previous</button>
          <span role="status">{status}</span>
          <button type="button" onClick={() => changeFlower(1)} disabled={flowerIndex === FLOWER_SCENES.length - 1}>Next</button>
        </div>

        <Link className="flowers-next" to="/preview">
          Turn the page <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default Flowers
