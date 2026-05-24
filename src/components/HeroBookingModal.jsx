import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { movies } from '../data/moviesData'
import './HeroBookingModal.css'

const HeroBookingModal = ({ onClose }) => {
  const navigate = useNavigate()

  const [cinema, setCinema] = useState('')
  const [movieId, setMovieId] = useState('')
  const [date, setDate] = useState('')

  const [availableDates, setAvailableDates] = useState([])

  useEffect(() => {
    if (!movieId) {
      setAvailableDates([])
      return
    }

    const movie = movies.find((m) => m.id === movieId)
    if (!movie) return

    const today = new Date()
    const dates = []

    // builds a rolling 30-day window and filters only valid screening days per movie
    for (let i = 0; i < 30; i++) {
      const d = new Date()
      d.setDate(today.getDate() + i)

      const day = d.getDay()

      // only include dates that match movie availability rules
      if (movie.availableDays === 'all' || movie.availableDays.includes(day)) {
        const formatted = d.toISOString().split('T')[0]
        dates.push(formatted)
      }
    }

    setAvailableDates(dates)

    // resets selected date because available options change when movie changes
    setDate('')
  }, [movieId])

  const handleContinue = () => {
    // prevents navigation if required booking info is missing
    if (!cinema || !date || !movieId) {
      alert('Completa todos los campos')
      return
    }

    navigate(`/buy/${movieId}`, {
      // passes selected options to checkout so user doesn't need to reselect them
      state: {
        preselected: {
          cinema,
          date,
        },
      },
    })
  }

  return (
    <div className="hero-modal-overlay">
      <div className="hero-modal">
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <h2>Encuentra tu función</h2>

        <select value={cinema} onChange={(e) => setCinema(e.target.value)}>
          <option value="">Selecciona cine</option>
          <option>San José</option>
          <option>Heredia</option>
          <option>Cartago</option>
        </select>

        <select value={movieId} onChange={(e) => setMovieId(e.target.value)}>
          <option value="">Selecciona película</option>
          {movies.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>

        <select
          value={date}
          onChange={(e) => setDate(e.target.value)}
          disabled={!movieId}
        >
          <option value="">Selecciona fecha</option>

          {/* dates are dynamically generated based on movie availability rules */}
          {availableDates.map((d) => (
            <option key={d} value={d}>
              {new Date(d + 'T00:00:00').toLocaleDateString('es-CR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </option>
          ))}
        </select>

        <button className="hero-btn btnWarning" onClick={handleContinue}>
          Continuar
        </button>
      </div>
    </div>
  )
}

export default HeroBookingModal
