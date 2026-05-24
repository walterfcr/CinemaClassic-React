import { useState, useEffect } from 'react'
import { db } from '../firebase'
import { doc, onSnapshot } from 'firebase/firestore'
import './SeatSelector.css'

const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const cols = Array.from({ length: 15 }, (_, i) => i + 1)

const SeatSelectorModal = ({
  selectedSeats,
  setSelectedSeats,
  onClose,
  movie,
  form,
}) => {
  const [occupiedSeats, setOccupiedSeats] = useState([])

  // sync occupied seats in realtime to prevent double booking conflicts
  useEffect(() => {
    // avoid loading seat data when showtime information is incomplete
    if (!form || !form.date || !form.tanda || !form.cinema || !movie) {
      setOccupiedSeats([])
      return
    }

    const [y, m, d] = form.date.split('-').map(Number)
    const selectedDate = new Date(y, m - 1, d)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // prevent loading reservations for already expired dates
    if (selectedDate < today) {
      setOccupiedSeats([])
      return
    }

    // generate a unique showtime reference for realtime seat tracking
    const showtimeId = `${movie.id}_${form.date}_${form.tanda}_${form.cinema}`
    const ref = doc(db, 'showtimes', showtimeId)

    // listen for seat availability updates across all connected users
    const unsubscribe = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const data = snap.data()

        const occupied = data.occupiedSeats || []
        const reserved = data.reservedSeats || []

        const now = Date.now()

        // ignore expired temporary reservations so seats become available again
        const activeReserved = reserved.filter((r) => r.expiresAt > now)

        // merge purchased and temporarily reserved seats into a single blocked list
        const blockedSeats = [
          ...occupied,
          ...activeReserved.map((r) => r.seatId),
        ]

        setOccupiedSeats(blockedSeats)
      } else {
        setOccupiedSeats([])
      }
    })

    return () => unsubscribe()
  }, [movie?.id, form?.date, form?.tanda, form?.cinema])

  const toggleSeat = (row, col) => {
    const id = `${row}${col}`

    // visually separate vip rows with different pricing
    const isVip = row === 'G' || row === 'H'

    // prevent selecting seats already taken by another user
    if (occupiedSeats.includes(id)) return

    const exists = selectedSeats.find((s) => s.id === id)

    // limit seat selection to avoid oversized reservations
    if (exists) {
      setSelectedSeats(selectedSeats.filter((s) => s.id !== id))
    } else {
      if (selectedSeats.length >= 10) return

      setSelectedSeats([
        ...selectedSeats,
        { id, type: isVip ? 'vip' : 'regular' },
      ])
    }
  }

  // calculate total dynamically based on regular vs vip seats
  const getTotal = () => {
    return selectedSeats.reduce((acc, seat) => {
      return acc + (seat.type === 'vip' ? 5000 : 3000)
    }, 0)
  }

  return (
    <div className="seat-overlay">
      <div className="seat-modal">
        <button className="seat-close" onClick={onClose}>
          ✕
        </button>

        <h3>Selecciona tus butacas (máx 10)</h3>

        <div className="seat-screen"></div>

        <div className="seat-prices">
          <span className="price-regular">🎟 Regular: ¢3000</span>
          <span className="price-vip">⭐ VIP (filas G–H): ¢5000</span>
        </div>

        <div className="seat-grid">
          {rows.flatMap((row) =>
            cols.map((col) => {
              const id = `${row}${col}`
              const isSelected = selectedSeats.some((s) => s.id === id)
              const isVip = row === 'G' || row === 'H'
              const isOccupied = occupiedSeats.includes(id)

              return (
                <button
                  key={id}
                  disabled={isOccupied}
                  className={`seat 
                    ${isVip ? 'vip' : ''} 
                    ${isSelected ? 'selected' : ''} 
                    ${isOccupied ? 'occupied' : ''}
                  `}
                  onClick={() => toggleSeat(row, col)}
                >
                  {id}
                </button>
              )
            }),
          )}
        </div>

        <div style={{ marginBottom: '10px', textAlign: 'center' }}>
          <strong>Butacas seleccionadas:</strong>{' '}
          {selectedSeats.length > 0
            ? selectedSeats.map((s) => s.id).join(', ')
            : 'Ninguna'}
        </div>

        <div style={{ marginBottom: '15px', textAlign: 'center' }}>
          <strong>Total:</strong> ¢{getTotal()}
        </div>

        <button className="seat-confirm" onClick={onClose}>
          Confirmar butacas
        </button>
      </div>
    </div>
  )
}

export default SeatSelectorModal
