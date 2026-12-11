
import { useState, useEffect } from 'react'

import {
  getBookings,
  createBooking,
  updateBooking,
  deleteBooking,
} from '../lib/bookingService'

import { STORAGE_KEYS } from '../lib/constants'

export default function useBookings() {
  const [bookings, setBookings] = useState(getBookings)

  function refreshBookings() {
    setBookings(getBookings())
  }

  function addBooking(data) {
    const booking = createBooking(data)
    refreshBookings()
    return booking
  }

  function editBooking(id, updates) {
    const booking = updateBooking(id, updates)
    refreshBookings()
    return booking
  }

  function removeBooking(id) {
    deleteBooking(id)
    refreshBookings()
  }

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEYS.BOOKINGS) {
        setBookings(getBookings())
      }
    }

    window.addEventListener('storage', handleStorage)

    return () => {
      window.removeEventListener(
        'storage',
        handleStorage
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
