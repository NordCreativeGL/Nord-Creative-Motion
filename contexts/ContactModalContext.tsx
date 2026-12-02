'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { CONTACT_ENABLED } from '@/lib/siteConfig'

interface ContactModalContextType {
  isOpen: boolean
  openModal: () => void
  closeModal: () => void
}

const ContactModalContext = createContext<ContactModalContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
})

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <ContactModalContext.Provider
      value={{
        isOpen,
        openModal: () => { if (CONTACT_ENABLED) setIsOpen(true) },
        closeModal: () => setIsOpen(false),
      }}
    >
      {children}
    </ContactModalContext.Provider>
  )
}

export function useContactModal() {
  return useContext(ContactModalContext)
}
