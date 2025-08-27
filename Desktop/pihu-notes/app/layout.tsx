import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import "./globals.css"

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
})

export const metadata: Metadata = {
  title: "PihuNotes - AI-Powered Interview Note Taking",
  description: "The AI-Powered Note-Taking Assistant That Helps HR Focus on the Conversation, Not the Notes",
  generator: "v0.app",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={bricolageGrotesque.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
