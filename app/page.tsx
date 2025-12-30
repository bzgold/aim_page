"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import ContactModal from "@/components/contact-modal"

export default function AboutPage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <header className="border-b border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <img src="/images/aims-banner-1-3.png" alt="AI MAKERSPACE" className="h-16" />
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="mb-4 text-lg font-semibold uppercase tracking-wider" style={{ color: "#6AAFC8" }}>
            From AI strike team to AI at scale.
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl font-serif">
            Transform Your Company with{" "}
            <span style={{ color: "#6AAFC8" }}>AI Expertise</span>
          </h1>
          <p className="mx-auto mb-12 max-w-3xl text-xl leading-relaxed text-white/90">
            From custom AI solutions to comprehensive team training, we partner with companies to build AI capabilities
            that deliver measurable results. Choose the path that fits your goals.
          </p>
        </div>
      </section>

      {/* Purpose and Mission Section */}
      <main className="mx-auto max-w-6xl px-6">
        {/* Purpose Section */}
        <section className="py-16">
          <h2 className="mb-8 text-6xl font-bold leading-tight font-serif">
            <span className="text-white">OUR </span>
            <span style={{ color: "#6AAFC8" }}>PURPOSE</span>
          </h2>
          <p className="text-xl leading-relaxed text-white">
            AI shouldn't be locked away in a black box. Our purpose is to open up AI expertise—making it accessible,
            understandable, and actionable for <span style={{ color: "#6AAFC8" }}>every company and every team member</span>. 
            When your people understand AI, they can build solutions that truly serve your business, delight your customers, and secure your future.
          </p>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <h2 className="mb-8 text-6xl font-bold leading-tight font-serif">
            <span className="text-white">OUR </span>
            <span style={{ color: "#6AAFC8" }}>MISSION</span>
          </h2>
          <p className="text-xl leading-relaxed text-white">
            We're on a mission to bridge the gap between AI potential and business reality. Every company deserves AI
            capabilities that work—not just in theory, but in practice. We partner with you to build solutions that
            integrate seamlessly, scale effectively, and deliver value consistently.
          </p>
        </section>

        {/* Values Section */}
        <section className="py-16">
          <h2 className="mb-12 text-6xl font-bold leading-tight font-serif">
            <span className="text-white">OUR </span>
            <span style={{ color: "#6AAFC8" }}>VALUES</span>
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border p-6" style={{ borderColor: "rgba(106, 175, 200, 0.2)", backgroundColor: "#1a1a1a" }}>
              <div className="mb-3 text-3xl">📚</div>
              <h3 className="mb-2 text-xl font-bold text-white">Results-Driven Learning</h3>
              <p className="text-lg leading-relaxed text-white/80">
                Every training program connects directly to business outcomes. We teach what works in production, not
                just what sounds good in theory.
              </p>
            </div>
            <div className="rounded-lg border p-6" style={{ borderColor: "rgba(106, 175, 200, 0.2)", backgroundColor: "#1a1a1a" }}>
              <div className="mb-3 text-3xl">🏗️</div>
              <h3 className="mb-2 text-xl font-bold text-white">Production-Ready Focus</h3>
              <p className="text-lg leading-relaxed text-white/80">
                We build solutions that work in the real world. Every project is designed to deploy, scale, and deliver
                value from day one.
              </p>
            </div>
            <div className="rounded-lg border p-6" style={{ borderColor: "rgba(106, 175, 200, 0.2)", backgroundColor: "#1a1a1a" }}>
              <div className="mb-3 text-3xl">🍋</div>
              <h3 className="mb-2 text-xl font-bold text-white">Clarity Over Complexity</h3>
              <p className="text-lg leading-relaxed text-white/80">
                We break down complex AI concepts into clear, actionable steps. Your team learns faster and applies
                knowledge immediately.
              </p>
            </div>
            <div className="rounded-lg border p-6" style={{ borderColor: "rgba(106, 175, 200, 0.2)", backgroundColor: "#1a1a1a" }}>
              <div className="mb-3 text-3xl">🤝</div>
              <h3 className="mb-2 text-xl font-bold text-white">Long-Term Partnership</h3>
              <p className="text-lg leading-relaxed text-white/80">
                We're invested in your success beyond the project timeline. Our goal is to help you build sustainable,
                self-sufficient AI capabilities.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16">
          <h2 className="mb-4 text-6xl font-bold leading-tight font-serif">
            <span className="text-white">OUR </span>
            <span style={{ color: "#6AAFC8" }}>TEAM</span>
          </h2>
          <p className="mb-16 text-xl text-white">Meet the folks who make it happen at AI Makerspace.</p>
          <div className="grid gap-12 md:grid-cols-2 max-w-4xl mx-auto">
            {/* Kat */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-48 h-48 mb-4 rounded-full overflow-hidden border-2 border-white/10">
                <Image
                  src="/images/kat.png"
                  alt="Kat"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 192px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white">KatGPT</h3>
            </div>
            {/* Betsy */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-48 h-48 mb-4 rounded-full overflow-hidden border-2 border-white/10">
                <Image
                  src="/images/betsy.png"
                  alt="Betsy"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 192px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white">BG</h3>
            </div>
          </div>
        </section>

        <section className="py-16">
          <h2 className="mb-4 text-6xl font-bold leading-tight font-serif">
            <span className="text-white">WHAT WE CAN </span>
            <span style={{ color: "#6AAFC8" }}>DO</span>
          </h2>
          <p className="mb-16 text-xl text-white/90">
            Four distinct paths to AI success. Each service is designed to meet you where you are and take you where you
            need to go.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Custom AI Solution Build */}
            <div
              className="group rounded-lg border transition-all duration-300 hover:border-opacity-60"
              style={{
                borderColor: "rgba(106, 175, 200, 0.3)",
                backgroundColor: "#1a1a1a",
                padding: "2.5rem",
              }}
            >
              <div
                className="mb-6 flex h-20 w-20 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: "rgba(106, 175, 200, 0.15)" }}
              >
                <span className="text-4xl">🏗️</span>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">Custom AI Solution Build</h3>
              <p className="mb-4 text-lg leading-relaxed text-white/80">
                We design and build production-ready AI solutions tailored to your specific business challenges. From
                concept to deployment, we deliver custom AI systems that solve real problems and drive measurable ROI.
              </p>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Custom AI application development</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Production deployment & integration</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Ongoing maintenance & support</span>
                </li>
              </ul>
            </div>

            {/* Build + Train Team */}
            <div
              className="group rounded-lg border transition-all duration-300 hover:border-opacity-60"
              style={{
                borderColor: "rgba(106, 175, 200, 0.3)",
                backgroundColor: "#1a1a1a",
                padding: "2.5rem",
              }}
            >
              <div
                className="mb-6 flex h-20 w-20 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: "rgba(106, 175, 200, 0.15)" }}
              >
                <span className="text-4xl">🚀🎓</span>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">Build + Train Your Team</h3>
              <p className="mb-4 text-lg leading-relaxed text-white/80">
                We build your AI solution while training your team to use it and contribute to its development. Your
                engineers learn by doing, gaining hands-on experience that enables them to maintain, expand, and evolve
                the system independently.
              </p>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Custom solution development</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Hands-on team training during build</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Knowledge transfer for long-term ownership</span>
                </li>
              </ul>
            </div>

            {/* AI Training & Culture */}
            <div
              className="group rounded-lg border transition-all duration-300 hover:border-opacity-60"
              style={{
                borderColor: "rgba(106, 175, 200, 0.3)",
                backgroundColor: "#1a1a1a",
                padding: "2.5rem",
              }}
            >
              <div
                className="mb-6 flex h-20 w-20 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: "rgba(106, 175, 200, 0.15)" }}
              >
                <span className="text-4xl">🎓</span>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">AI Training & Culture</h3>
              <p className="mb-4 text-lg leading-relaxed text-white/80">
                Transform your organization's AI capabilities through comprehensive training programs. We help build an
                AI-ready culture where your teams understand, embrace, and effectively leverage AI tools and
                methodologies.
              </p>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Comprehensive AI education programs</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Cultural transformation workshops</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Best practices & AI strategy guidance</span>
                </li>
              </ul>
            </div>

            {/* The Complete Package */}
            <div
              className="group relative overflow-hidden rounded-lg border transition-all duration-300 hover:border-opacity-80"
              style={{
                borderColor: "rgba(106, 175, 200, 0.5)",
                background: "linear-gradient(135deg, #1a1a1a 0%, rgba(106, 175, 200, 0.05) 100%)",
                padding: "2.5rem",
              }}
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: "#6AAFC8" }} />
              <div
                className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: "rgba(106, 175, 200, 0.2)" }}
              >
                <span className="text-4xl">💼</span>
              </div>
              <div className="mb-2 inline-block rounded-full px-3 py-1 text-sm font-semibold" style={{ backgroundColor: "rgba(106, 175, 200, 0.2)", color: "#6AAFC8" }}>
                MOST COMPREHENSIVE
              </div>
              <h3 className="mb-4 text-2xl font-bold text-white">The Complete Package</h3>
              <p className="mb-4 text-lg leading-relaxed text-white/80">
                Everything you need for long-term AI success. We build custom solutions, train your teams, and help
                establish an AI culture that ensures your organization thrives with AI for years to come.
              </p>
              <ul className="space-y-2 text-white/70">
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Custom AI solution development</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Comprehensive team training & enablement</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>AI culture transformation</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2" style={{ color: "#6AAFC8" }}>→</span>
                  <span>Long-term partnership & support</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-white/10 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl font-serif text-balance">
              Ready to Transform Your Company with{" "}
              <span style={{ color: "#6AAFC8" }}>AI?</span>
            </h2>
            <p className="mb-12 text-xl leading-relaxed text-white/90">
              Whether you need a custom AI solution, team training, or a complete transformation, we're here to help you
              build AI capabilities that drive real business value.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="min-w-[220px] text-lg font-semibold transition-all hover:scale-105"
                style={{ backgroundColor: "#6AAFC8", color: "#000" }}
                onClick={() => setIsContactModalOpen(true)}
              >
                Let's Build Together
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-12">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-white/60">© 2025 AI Makerspace Consulting. All Rights Reserved.</p>
          <p className="mt-2 text-xs text-white/40">
            Empowering companies to build, deploy, and scale AI solutions that drive real business value.
          </p>
        </div>
      </footer>

      {/* Contact Modal */}
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  )
}
