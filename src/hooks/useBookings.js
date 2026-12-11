
import { useState, useEffect } from 'react'

import {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
} from '../lib/bookingService'

import { STORAGE_KEYS } from '../lib/constants'

const BOOKING_EVENT = 'inertia-bookings-updated'

export default function useBookings() {
  const [bookings, setBookings] = useState(getBookings)

  function refreshBookings() {
    setBookings(getBookings())
  }

  function notifyChange() {
    refreshBookings()

    window.dispatchEvent(
      new Event(BOOKING_EVENT)
    )
  }

  function addBooking(data) {
    const booking = createBooking(data)

    notifyChange()

    return booking
  }

  function editBooking(id, updates) {
    const booking = updateBooking(id, updates)

    notifyChange()

    return booking
  }

  function removeBooking(id) {
    deleteBooking(id)

    notifyChange()
  }

  useEffect(() => {

    function handleStorage(event) {
      if (
        event.key === STORAGE_KEYS.BOOKINGS ||
        event.key === null
      ) {
        setBookings(getBookings())
      }
    }

    function handleBookingUpdate() {
      setBookings(getBookings())
    }

    window.addEventListener(
      'storage',
      handleStorage
    )

    window.addEventListener(
      BOOKING_EVENT,
      handleBookingUpdate
    )

    return () => {

      window.removeEventListener(
        'storage',
        handleStorage
      )

      window.removeEventListener(
        BOOKING_EVENT,
        handleBookingUpdate
      )

    }

  }, [])

  return {
    bookings,
    addBooking,
    editBooking,
    removeBooking,
    refreshBookings,
  }
}
