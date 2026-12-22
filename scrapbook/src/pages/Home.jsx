import { useState } from 'react'
import { useNavigate } from 'react-router'
import { person } from '../data/siteData.mjs'
import { publicAsset } from '../utils/publicAsset'
import './Home.css'

const CAKE_FRAMES = [1, 2, 3, 4].map((frame) => publicAsset(`/assets/cake-${frame}.png`))
const BIRTHDAY_MELODY = [
  [294, 250], [294, 250], [330, 500], [294, 500], [392, 500], [370, 1000],
  [294, 250], [294, 250], [330, 500], [294, 500], [440, 500], [392, 1000],
  [294, 250], [294, 250], [587, 500], [494, 500], [392, 500], [370, 500], [330, 1000],
  [523, 250], [523, 250], [494, 500], [392, 500], [440, 500], [392, 1000],
]

const FONT_URL = publicAsset('/assets/rainyhearts.ttf')
const FONT_FACE_CSS = `@font-face { font-family: 'RainyHearts'; src: url('${FONT_URL}') format('truetype'); font-display: swap; }`

const wait = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds))

const playTone = (audioContext, frequency, duration) => {
  const oscillator = audioContext.createOscillator()
  const volume = audioContext.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.value = frequency
  volume.gain.value = 0.12
  oscillator.connect(volume)
  volume.connect(audioContext.destination)
  oscillator.start()
  oscillator.stop(audioContext.currentTime + duration / 1000)
}

const Home = () => {
  const navigate = useNavigate()
  const [cakeFrame, setCakeFrame] = useState(0)
  const [cakeMessage, setCakeMessage] = useState('')
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState('Tap below to start your birthday song.')

  const startSurprise = async () => {
    setPlaying(true)
    setStatus('Get ready...')
    setCakeMessage('')

    let audioContext
    try {
      audioContext = new AudioContext()
      await audioContext.resume()

      for (let index = 0; index < 3; index += 1) {
        setCakeFrame(index)
        setCakeMessage(String(3 - index))
        playTone(audioContext, 880, 80)
        await wait(700)
      }

      setCakeFrame(3)
      setCakeMessage('happy birthday!')
      setStatus('Happy birthday!')

      for (const [frequency, duration] of BIRTHDAY_MELODY) {
        playTone(audioContext, frequency, duration)
        await wait(duration + 30)
      }

      navigate('/flowers')
    } catch (error) {
      console.error('Could not play the birthday surprise:', error)
      setStatus('The music could not start. Check your sound and try again.')
      setPlaying(false)
      setCakeFrame(0)
      setCakeMessage('')
    } finally {
      if (audioContext) await audioContext.close()
    }
  }

  return (
    <main className="birthday-home">
      <style>{FONT_FACE_CSS}</style>
      <section className="birthday-card" aria-labelledby="birthday-title">
        <p className="birthday-date">{person.birthday}</p>
        <h1 id="birthday-title">Happy Birthday, {person.name}!</h1>
        <p className="birthday-subtitle">A little Gotham cake, a birthday song, and a few surprises just for you.</p>

        <div className="cake-stage">
          <img
            src={CAKE_FRAMES[cakeFrame]}
            alt={cakeMessage === 'happy birthday!' ? 'Birthday cake with a birthday greeting' : 'A smiling birthday cake'}
          />
          {cakeMessage && <span className={`cake-message${cakeMessage.length > 1 ? ' cake-message--greeting' : ''}`}>{cakeMessage}</span>}
        </div>

        <button className="birthday-start" type="button" onClick={startSurprise} disabled={playing}>
          {playing ? 'Your birthday song is playing…' : 'Start the surprise'}
        </button>
        <p className="birthday-status" role="status">{status}</p>
      </section>
    </main>
  )
}

export default Home
