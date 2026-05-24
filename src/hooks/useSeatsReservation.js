import { useState, useEffect } from 'react'
import {
  reserveSeatsService,
  releaseSeatsService,
} from '../services/showtimeService'

// keep reservation state isolated from the purchase flow
export const useSeatsReservation = ({ movie, form, user }) => {
  const [selectedSeats, setSelectedSeats] = useState([])
  const [reserved, setReserved] = useState(false)

  const reserveSeats = async () => {
    // prevent seat reservations for unauthenticated users
    if (!user) {
      throw new Error('NOT_AUTH')
    }

    // reserve selected seats before purchase confirmation
    await reserveSeatsService({
      movie,
      form,
      selectedSeats,
      user,
    })

    setReserved(true)
  }

  const releaseSeats = async () => {
    if (!user) return

    // release seats when user edits selection or leaves the flow
    await releaseSeatsService({
      movie,
      form,
      selectedSeats,
      user,
    })

    setReserved(false)
    setSelectedSeats([])
  }

  // clear stale selections when showtime details change
  useEffect(() => {
    setSelectedSeats([])
    setReserved(false)
  }, [form.date, form.tanda, form.cinema])

  return {
    selectedSeats,
    setSelectedSeats,
    reserved,
    reserveSeats,
    releaseSeats,
  }
}
