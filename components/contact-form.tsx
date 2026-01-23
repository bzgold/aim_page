"use client"

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, Send, X } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { emailConfig } from '@/lib/config'

interface ContactFormProps {
  isOpen: boolean
  onClose: () => void
  onBack?: () => void
}

export default function ContactForm({ isOpen, onClose, onBack }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const formRef = useRef<HTMLFormElement>(null)
  const nameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        nameInputRef.current?.focus()
      }, 100)
    } else {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitStatus('idle')
      setErrorMessage('')
    }
  }, [isOpen])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Debug: Log config to see what's loaded
    console.log('EmailJS Config Check:', {
      hasPublicKey: !!emailConfig.publicKey,
      hasServiceId: !!emailConfig.serviceId,
      hasTemplateId: !!emailConfig.templateId,
      publicKeyLength: emailConfig.publicKey?.length || 0,
      serviceId: emailConfig.serviceId?.substring(0, 10) + '...',
      templateId: emailConfig.templateId?.substring(0, 10) + '...',
    })

    try {
      // Check if EmailJS is configured
      if (!emailConfig.publicKey || !emailConfig.serviceId || !emailConfig.templateId) {
        console.warn('EmailJS not configured. Missing:', {
          publicKey: !emailConfig.publicKey,
          serviceId: !emailConfig.serviceId,
          templateId: !emailConfig.templateId,
        })
        console.warn('Make sure you have restarted your dev server after adding .env.local values!')
        // Fallback to mailto if EmailJS is not configured
        const subject = encodeURIComponent(formData.subject || 'Contact Form Submission')
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )
        const mailtoLink = `mailto:${emailConfig.recipients.primary}?subject=${subject}&body=${body}`
        window.location.href = mailtoLink
        setSubmitStatus('success')
        setTimeout(() => {
          setFormData({ name: '', email: '', subject: '', message: '' })
          setSubmitStatus('idle')
          onClose()
        }, 2000)
        return
      }

      console.log('Sending email with EmailJS...', {
        serviceId: emailConfig.serviceId,
        templateId: emailConfig.templateId,
        hasPublicKey: !!emailConfig.publicKey,
      })

      // Initialize EmailJS with public key
      emailjs.init(emailConfig.publicKey)

      // Prepare email template parameters
      // Note: In your EmailJS template, use {{name}}, {{email}}, {{subject}}, {{message}}
      // Set "To Email" in your EmailJS template settings to: betsy@aimakerspace.io
      const templateParams = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      }

      console.log('Template params:', templateParams)

      // Send email using EmailJS
      const response = await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        templateParams
      )

      console.log('Email sent successfully:', response)

      // Set success status
      setSubmitStatus('success')

      // Reset form after a delay
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' })
        setSubmitStatus('idle')
        onClose()
      }, 2000)
    } catch (error: any) {
      console.error('Error sending email:', error)
      console.error('Error details:', {
        text: error?.text,
        status: error?.status,
        message: error?.message,
      })

      // Set user-friendly error message
      let userError = 'There was an error sending your message. '

      if (error?.text) {
        userError += `Error: ${error.text}`
      } else if (error?.message) {
        userError += `Error: ${error.message}`
      } else if (error?.status) {
        userError += `Error code: ${error.status}`
      } else {
        userError += 'Please check your EmailJS configuration.'
      }

      setErrorMessage(userError)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-lg bg-[#1a1a1a] border border-white/10 shadow-xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-form-title"
      >
        <div className="flex justify-between items-center p-6 pb-0">
          {onBack && (
            <button
              className="w-11 h-11 flex items-center justify-center rounded-lg bg-transparent text-white hover:bg-white/10 transition-colors"
              onClick={onBack}
              aria-label="Go back to options"
              type="button"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <button
            className="w-11 h-11 flex items-center justify-center rounded-lg bg-transparent text-white hover:bg-white/10 transition-colors ml-auto"
            onClick={onClose}
            aria-label="Close contact form"
            type="button"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6 pt-4 overflow-y-auto flex-1">
          <h2 id="contact-form-title" className="text-3xl font-bold text-white mb-2">
            Contact Us
          </h2>
          <p className="text-lg text-white/70 mb-6">
            Send us a message and we'll get back to you as soon as possible.
          </p>
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-base font-semibold text-white">
                Name <span className="text-[#6AAFC8]">*</span>
              </label>
              <input
                ref={nameInputRef}
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-white/10 bg-black text-white placeholder:text-white/50 focus:outline-none focus:border-[#6AAFC8] transition-colors"
                placeholder="Your name"
                aria-required="true"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-base font-semibold text-white">
                Email <span className="text-[#6AAFC8]">*</span>
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-white/10 bg-black text-white placeholder:text-white/50 focus:outline-none focus:border-[#6AAFC8] transition-colors"
                placeholder="your.email@example.com"
                aria-required="true"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-subject" className="text-base font-semibold text-white">
                Subject <span className="text-[#6AAFC8]">*</span>
              </label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-white/10 bg-black text-white placeholder:text-white/50 focus:outline-none focus:border-[#6AAFC8] transition-colors"
                placeholder="What is this regarding?"
                aria-required="true"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="text-base font-semibold text-white">
                Message <span className="text-[#6AAFC8]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border-2 border-white/10 bg-black text-white placeholder:text-white/50 focus:outline-none focus:border-[#6AAFC8] transition-colors resize-y"
                placeholder="Tell us about your project or question..."
                aria-required="true"
              />
            </div>
            {submitStatus === 'success' && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-500 text-sm">
                Message sent! We'll get back to you soon.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-sm">
                {errorMessage || 'There was an error sending your message. Please try again or email us directly.'}
              </div>
            )}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-[#6AAFC8] text-black font-semibold rounded-lg hover:bg-[#6AAFC8]/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                'Sending...'
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>,
    document.body
  )
}

