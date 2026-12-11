
import { STORAGE_KEYS } from './constants'

const STORAGE_KEY = STORAGE_KEYS.BOOKINGS

// Retrieve all bookings
export function getBookings() {
  const stored = localStorage.getItem(STORAGE_KEY)

  if (!stored) return []

  const bookings = JSON.parse(stored)

  if (!Array.isArray(bookings)) {
    throw new Error('Invalid booking storage format')
  }

  return bookings
}

// Save bookings to local storage
function saveBookings(bookings) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookings)
  )

  return bookings
}

// Create a new booking
export function createBooking(data) {
  const bookings = getBookings()

  const newBooking = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  saveBookings([newBooking, ...bookings])

  return newBooking
}

// Retrieve an individual booking
export function getBookingById(id) {
  return getBookings().find(
    (booking) => booking.id === id
  )
}

// Update an existing booking
export function updateBooking(id, updates) {
  const bookings = getBookings()

  const existing = bookings.find(
    (booking) => booking.id === id
  )

  if (!existing) {
    throw new Error('Booking not found')
  }

  const updatedBooking = {
    ...existing,
    ...updates,
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  }

  saveBookings(
    bookings.map((booking) =>
      booking.id === id
        ? updatedBooking
        : booking
    )
  )

  return updatedBooking
}

// Delete a booking
export function deleteBooking(id) {
  const bookings = getBookings()

  const updatedBookings = bookings.filter(
    (booking) => booking.id !== id
  )

  return saveBookings(updatedBookings)
}

// Calculate outstanding balance
export function getOutstandingBalance(booking) {
  return Math.max(
    0,
    Number(booking.totalPrice || 0) -
    Number(booking.amountPaid || 0)
  )
}

// Determine payment status
export function getPaymentStatus(booking) {
  const total = Number(booking.totalPrice || 0)
  const paid = Number(booking.amountPaid || 0)

  if (paid >= total) return 'Paid'
  if (paid <= 0) return 'Unpaid'

  return 'Partially Paid'
}
