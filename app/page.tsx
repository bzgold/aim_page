"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import ContactModal from "@/components/contact-modal"
import { Linkedin, Twitter, Youtube, FileText } from "lucide-react"

export default function AboutPage() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <header className="border-b border-white/10 px-6 py-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <img src="/images/aims-banner-1-3.png" alt="AI MAKERSPACE" className="h-16" />
          <Button
            size="default"
            className="font-semibold transition-all hover:scale-105"
            style={{ backgroundColor: "#6AAFC8", color: "#000" }}
            onClick={() => setIsContactModalOpen(true)}
          >
            Book with us now
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="mb-4 text-lg font-semibold uppercase tracking-wider" style={{ color: "#6AAFC8" }}>
            Your AI Strike Team to Build, Ship, and Scale
          </p>
          <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl font-serif">
            Transform Your Company with{" "}
            <span style={{ color: "#6AAFC8" }}>AI Expertise</span>
          </h1>
          <p className="mx-auto mb-12 max-w-3xl text-xl leading-relaxed text-white/90">
            Many AI efforts stall when moving from prototype to production due to reliability, integration, and ownership challenges. We bridge that gap by shipping production AI systems, enabling teams, and driving measurable results.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6">

        <section className="py-16">
          <h2 className="mb-4 text-4xl font-bold leading-tight text-white md:text-6xl font-serif">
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

        {/* Team Section */}
        <section className="py-16">
          <h2 className="mb-4 text-5xl font-bold leading-tight text-white md:text-7xl font-serif">
            <span className="text-white">OUR </span>
            <span style={{ color: "#6AAFC8" }}>TEAM</span>
          </h2>
          <p className="mb-16 text-xl text-white">Meet the folks who make it happen at AI Makerspace.</p>
          
          {/* First Row: Greg, Wiz, Jacops */}
          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto mb-8">
            {/* Greg */}
            <div className="flex flex-col items-center text-center bg-[#1a1a1a] rounded-lg border border-white/10 p-6">
              <div className="relative w-64 h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/greg.jpeg"
                  alt="Dr. Greg Loughnane"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">"Dr. Greg" Loughnane</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-[#6AAFC8] mb-4">Co-Founder & CEO</p>
              <Button
                className="mb-6 bg-gradient-to-r from-[#6AAFC8] to-[#5a9fb8] text-black font-semibold hover:opacity-90"
                asChild
              >
                <a href="https://aimakerspace.io/dr-greg/" target="_blank" rel="noopener noreferrer">
                  Read My Story
                </a>
              </Button>
              <div className="flex gap-3 mb-3">
                <a href="https://www.linkedin.com/in/gregloughnane/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
                <a href="https://www.youtube.com/@GregOnLock" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Youtube className="w-5 h-5 text-white" />
                </a>
                <a href="https://unautomatable.substack.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <FileText className="w-5 h-5 text-white" />
                </a>
              </div>
              <a href="mailto:greg@aimakerspace.io" className="text-[#6AAFC8] hover:underline text-sm">
                greg@aimakerspace.io
              </a>
            </div>
            {/* Wiz */}
            <div className="flex flex-col items-center text-center bg-[#1a1a1a] rounded-lg border border-white/10 p-6">
              <div className="relative w-64 h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/wiz.jpg"
                  alt="Chris The Wiz Alexiuk"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Chris "The Wiz" Alexiuk</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-[#6AAFC8] mb-4">Co-Founder & CTO</p>
              <div className="flex gap-3 mb-3">
                <a href="https://x.com/llm_wizard" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Twitter className="w-5 h-5 text-white" />
                </a>
                <a href="https://www.linkedin.com/in/csalexiuk/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
                <a href="https://www.youtube.com/@chrisalexiuk" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Youtube className="w-5 h-5 text-white" />
                </a>
                <a href="https://www.alexi.uk/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <FileText className="w-5 h-5 text-white" />
                </a>
              </div>
              <a href="mailto:chris@alexi.uk" className="text-[#6AAFC8] hover:underline text-sm">
                chris@alexi.uk
              </a>
            </div>
            {/* Jacops */}
            <div className="flex flex-col items-center text-center bg-[#1a1a1a] rounded-lg border border-white/10 p-6">
              <div className="relative w-64 h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/jacops.jpg"
                  alt="Jacob Jacops Kilpatrick"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Jacob "Jacops" Kilpatrick</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-[#6AAFC8] mb-4">Course Operations Lead</p>
              <div className="flex gap-3 mb-3">
                <a href="https://www.linkedin.com/in/jacobkilpatrickai/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
              </div>
              <a href="mailto:jacob@aimakerspace.io" className="text-[#6AAFC8] hover:underline text-sm">
                jacob@aimakerspace.io
              </a>
            </div>
          </div>

          {/* Second Row: Kat and Betsy */}
          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            {/* Kat */}
            <div className="flex flex-col items-center text-center bg-[#1a1a1a] rounded-lg border border-white/10 p-6">
              <div className="relative w-64 h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/kat.png"
                  alt="Kat"
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">KatGPT</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-[#6AAFC8] mb-4">Lead</p>
              <div className="flex gap-3 mb-3">
                <a href="https://www.linkedin.com/in/katerina-gawthorpe/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
              </div>
              <a href="mailto:kat@aimakerspace.io" className="text-[#6AAFC8] hover:underline text-sm">
                kat@aimakerspace.io
              </a>
            </div>
            {/* Betsy */}
            <div className="flex flex-col items-center text-center bg-[#1a1a1a] rounded-lg border border-white/10 p-6">
              <div className="relative w-64 h-64 mb-6 rounded-lg overflow-hidden">
                <Image
                  src="/images/betsy.png"
                  alt="Betsy"
                  fill
                  className="object-cover grayscale"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">BBG</h3>
              <p className="text-sm font-medium uppercase tracking-wider text-[#6AAFC8] mb-4">Lead</p>
              <div className="flex gap-3 mb-3">
                <a href="https://www.linkedin.com/in/betsybgold/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded hover:bg-white/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
              </div>
              <a href="mailto:betg@eve-insight.ai" className="text-[#6AAFC8] hover:underline text-sm">
                betg@eve-insight.ai
              </a>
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
