'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { PRICING_ENABLED } from '@/lib/siteConfig'

interface PricingModalContextType {
  isPricingModalOpen: boolean
  openPricingModal: () => void
  closePricingModal: () => void
}

const PricingModalContext = createContext<PricingModalContextType>({
  isPricingModalOpen: false,
  openPricingModal: () => {},
  closePricingModal: () => {},
})

export function PricingModalProvider({ children }: { children: ReactNode }) {
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false)
  return (
    <PricingModalContext.Provider
      value={{
        isPricingModalOpen,
        openPricingModal: () => { if (PRICING_ENABLED) setIsPricingModalOpen(true) },
        closePricingModal: () => setIsPricingModalOpen(false),
      }}
    >
      {children}
    </PricingModalContext.Provider>
  )
}

export function usePricingModal() {
  return useContext(PricingModalContext)
}
