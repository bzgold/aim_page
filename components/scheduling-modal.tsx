"use client"

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import Cal, { getCalApi } from '@calcom/embed-react'

interface SchedulingModalProps {
  isOpen: boolean
  onClose: () => void
  calUsername?: string
  eventSlug?: string
}

export default function SchedulingModal({
  isOpen,
  onClose,
  calUsername = 'aimakerspace',
  eventSlug,
}: SchedulingModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocusedElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const initCal = async () => {
      const cal = await getCalApi()
      cal('ui', {
        theme: 'dark',
        styles: {
          branding: {
            brandColor: '#6AAFC8',
          },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    }

    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement
      initCal()
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 100)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      if (previouslyFocusedElement.current) {
        previouslyFocusedElement.current.focus()
      }
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const calLink = eventSlug ? `${calUsername}/${eventSlug}` : calUsername

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl rounded-lg bg-[#1a1a1a] border border-white/10 shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="scheduling-modal-title"
      >
        <button
          ref={closeButtonRef}
          className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-lg bg-transparent text-white hover:bg-white/10 transition-colors z-10"
          onClick={onClose}
          aria-label="Close scheduling modal"
          type="button"
        >
          <X size={24} />
        </button>
        <div className="p-8 overflow-auto flex-1">
          <h2 id="scheduling-modal-title" className="text-3xl font-bold text-white mb-2 pr-12">
            Schedule a Consultation
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Book a time to discuss how AI can transform your business
          </p>
          <div className="w-full h-[600px] border border-white/10 rounded-lg overflow-hidden">
            <Cal
              calLink={calLink}
              style={{ width: '100%', height: '100%', overflow: 'scroll' }}
              config={{
                theme: 'dark',
              }}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

