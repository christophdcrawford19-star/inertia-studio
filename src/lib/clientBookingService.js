
import { getBookings } from './bookingService'
import { getOutstandingBalance } from './bookingService'

export function getClientBookings(clientId) {
  if (!clientId) return []

  return getBookings()
    .filter((booking) => booking.clientId === clientId)
    .sort((a, b) =>
      (b.date || '').localeCompare(a.date || '')
    )
}

export function getClientBookingStats(bookings, clientId) {
  const linkedBookings = bookings.filter(
    (booking) => booking.clientId === clientId
  )

  const activeBookings = linkedBookings.filter(
    (booking) => booking.status !== 'Cancelled'
  )

  const totalValue = activeBookings.reduce(
    (sum, booking) =>
      sum + Number(booking.totalPrice || 0),
    0
  )

  const totalPaid = activeBookings.reduce(
    (sum, booking) =>
      sum + Number(booking.amountPaid || 0),
    0
  )

  const outstandingBalance = activeBookings.reduce(
    (sum, booking) =>
      sum + getOutstandingBalance(booking),
    0
  )

  return {
    totalBookings: linkedBookings.length,
    activeBookings: activeBookings.length,

    completedBookings: activeBookings.filter(
      (booking) => booking.status === 'Completed'
    ).length,

    totalValue,
    totalPaid,
    outstandingBalance,

    isReturningClient: activeBookings.length > 1,
  }
}

export function hasLinkedBookings(clientId) {
  return getClientBookings(clientId).length > 0
}
