export function getMeetingDay(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long'
  })
}

export function getMeetingDayNumber(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    day: '2-digit'
  })
}

export function getMeetingMonth(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short'
  })
}