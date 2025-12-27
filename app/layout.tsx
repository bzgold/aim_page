import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Roboto_Slab, Golos_Text } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["700"],
})
const _golosText = Golos_Text({
  subsets: ["latin"],
  weight: ["600"],
})

export const metadata: Metadata = {
  title: "AI Strike Team - Expert AI Consulting & Training",
  description:
    "Transform your organization with AI through expert consulting, hands-on training, and cutting-edge implementation services.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_golosText.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
