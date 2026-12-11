
import { WORKFLOW_STATUSES } from './constants'
import { getOutstandingBalance } from './bookingService'

export function getTodayKey() {
  const now = new Date()

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
}

export function getDashboardAnalytics(bookings) {
  const today = getTodayKey()

  // Exclude cancelled bookings from active business totals
  const activeBookings = bookings.filter(
    (booking) => booking.status !== 'Cancelled'
  )

  // Total value of non-cancelled bookings
  const totalBookingValue = activeBookings.reduce(
    (total, booking) =>
      total + Number(booking.totalPrice || 0),
    0
  )

  // Cumulative payments recorded on active bookings
  const totalReceived = activeBookings.reduce(
    (total, booking) =>
      total + Number(booking.amountPaid || 0),
    0
  )

  // Outstanding client payments
  const totalOutstanding = activeBookings.reduce(
    (total, booking) =>
      total + getOutstandingBalance(booking),
    0
  )

  // Upcoming photography sessions
  const upcomingBookings = activeBookings
    .filter((booking) =>
      booking.date &&
      booking.date >= today &&
      ['Confirmed', 'Pending'].includes(booking.status) &&
      (!booking.workflowStatus ||
        booking.workflowStatus === 'Scheduled')
    )
    .sort((a, b) => {
      const dateA = `${a.date}T${a.startTime || '00:00'}`
      const dateB = `${b.date}T${b.startTime || '00:00'}`

      return dateA.localeCompare(dateB)
    })

  // Undelivered sessions with deadlines
  const deliveryDeadlines = activeBookings
    .filter((booking) =>
      booking.deliveryDeadline &&
      booking.workflowStatus !== 'Delivered'
    )
    .map((booking) => ({
      ...booking,
      isOverdue: booking.deliveryDeadline < today,
    }))
    .sort((a, b) =>
      a.deliveryDeadline.localeCompare(
        b.deliveryDeadline
      )
    )

  const overdueDeliveries = deliveryDeadlines.filter(
    (booking) => booking.isOverdue
  )

  // Production pipeline statistics
  const workflow = WORKFLOW_STATUSES.map((stage) => ({
    stage,
    count: activeBookings.filter((booking) => {
      const currentStage = WORKFLOW_STATUSES.includes(
        booking.workflowStatus
      )
        ? booking.workflowStatus
        : 'Scheduled'

      return currentStage === stage
    }).length,
  }))

  return {
    totalBookingValue,
    totalReceived,
    totalOutstanding,
    totalBookings: activeBookings.length,
    upcomingBookings,
    deliveryDeadlines,
    overdueDeliveries,
    workflow,
  }
}
