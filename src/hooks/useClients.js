
import { useState, useEffect } from 'react'

import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
} from '../lib/clientService'

import { STORAGE_KEYS } from '../lib/constants'

const CLIENT_EVENT = 'inertia-clients-updated'

export default function useClients() {
  const [clients, setClients] = useState(getClients)

  function refreshClients() {
    setClients(getClients())
  }

  function notifyChange() {
    refreshClients()

    window.dispatchEvent(
      new Event(CLIENT_EVENT)
    )
  }

  function addClient(data) {
    const client = createClient(data)

    notifyChange()

    return client
  }

  function editClient(id, updates) {
    const client = updateClient(id, updates)

    notifyChange()

    return client
  }

  function removeClient(id) {
    deleteClient(id)

    notifyChange()
  }

  useEffect(() => {

    function handleStorage(event) {
      if (
        event.key === STORAGE_KEYS.CLIENTS ||
        event.key === null
      ) {
        setClients(getClients())
      }
    }

    function handleClientUpdate() {
      setClients(getClients())
    }

    window.addEventListener(
      'storage',
      handleStorage
    )

    window.addEventListener(
      CLIENT_EVENT,
      handleClientUpdate
    )

    return () => {

      window.removeEventListener(
        'storage',
        handleStorage
      )

      window.removeEventListener(
        CLIENT_EVENT,
        handleClientUpdate
      )

    }

  }, [])

  return {
    clients,
    addClient,
    editClient,
    removeClient,
    refreshClients,
  }
}
