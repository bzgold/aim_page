"use client"

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Mail, Calendar, X } from 'lucide-react'
import ContactForm from './contact-form'
import SchedulingModal from './scheduling-modal'
import { calConfig } from '@/lib/config'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [showContactForm, setShowContactForm] = useState(false)
  const [showScheduling, setShowScheduling] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previouslyFocusedElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previouslyFocusedElement.current = document.activeElement as HTMLElement
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 100)
      document.body.style.overflow = 'hidden'
    } else {
      setShowContactForm(false)
      setShowScheduling(false)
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
        if (showContactForm || showScheduling) {
          setShowContactForm(false)
          setShowScheduling(false)
        } else {
          onClose()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, showContactForm, showScheduling, onClose])

  if (!isOpen) return null

  const handleBack = () => {
    setShowContactForm(false)
    setShowScheduling(false)
  }

  const modalContent = (
    <>
      {showContactForm && (
        <ContactForm
          isOpen={true}
          onClose={() => {
            setShowContactForm(false)
            onClose()
          }}
          onBack={handleBack}
        />
      )}

      {showScheduling && (
        <SchedulingModal
          isOpen={true}
          onClose={() => {
            setShowScheduling(false)
            onClose()
          }}
          calUsername={calConfig.username}
        />
      )}

      {!showContactForm && !showScheduling && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={onClose}
        >
          <div
            ref={modalRef}
            className="relative w-full max-w-lg rounded-lg bg-[#1a1a1a] border border-white/10 shadow-xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
          >
            <button
              ref={closeButtonRef}
              className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-lg bg-transparent text-white hover:bg-white/10 transition-colors"
              onClick={onClose}
              aria-label="Close contact modal"
              type="button"
            >
              <X size={24} />
            </button>
            <div className="p-8">
              <h2 id="contact-modal-title" className="text-3xl font-bold text-white mb-2 pr-12">
                Let's Connect
              </h2>
              <p className="text-lg text-white/70 mb-8">
                Choose how you'd like to reach out
              </p>
              <div className="flex flex-col gap-4">
                <button
                  className="flex items-start gap-4 p-6 rounded-lg border border-white/10 bg-[#1a1a1a] text-white hover:border-[#6AAFC8]/50 hover:bg-[#1a1a1a]/80 transition-all text-left"
                  onClick={() => setShowContactForm(true)}
                  aria-label="Contact us via email"
                >
                  <Mail size={24} className="text-[#6AAFC8] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Contact Us</h3>
                    <p className="text-white/70">
                      Send us a message and we'll get back to you
                    </p>
                  </div>
                </button>
                <button
                  className="flex items-start gap-4 p-6 rounded-lg border border-white/10 bg-[#1a1a1a] text-white hover:border-[#6AAFC8]/50 hover:bg-[#1a1a1a]/80 transition-all text-left"
                  onClick={() => setShowScheduling(true)}
                  aria-label="Schedule a meeting"
                >
                  <Calendar size={24} className="text-[#6AAFC8] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Schedule a Meeting</h3>
                    <p className="text-white/70">
                      Book a time to discuss your project
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )

  return createPortal(modalContent, document.body)
}

