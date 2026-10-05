import { createContext, useContext } from 'react'

// openContact({ service }) opens the enquiry popup; `service` names the service the visitor came from.
export const ContactContext = createContext(() => {})

export const useContact = () => useContext(ContactContext)
