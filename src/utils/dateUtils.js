// normalize dates into a consistent yyyy-mm-dd format
export const formatLocalDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// prevent selecting showtimes too close to the current time
export const isPastTime = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) return false

  const now = new Date()

  const [year, month, day] = dateStr.split('-').map(Number)
  const [hour, minute] = timeStr.split(':').map(Number)

  const selectedDateTime = new Date(year, month - 1, day, hour, minute)

  const buffer = 15 * 60 * 1000

  return selectedDateTime.getTime() + buffer < now.getTime()
}

// format countdown values into mm:ss display format
export const formatTime = (seconds) => {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}
