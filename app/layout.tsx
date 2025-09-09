import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "GS MENUAI - 해상풍력 장비 지원 시스템",
  description: "QR코드 기반 장비 매뉴얼 및 AI 지원 시스템. GS엔텍 해상풍력 하부구조물 제작을 위한 스마트 솔루션",
  keywords: "GS엔텍, 해상풍력, Easy Laser, QR코드, 장비 매뉴얼, AI 지원",
  authors: [{ name: "GS엔텍", url: "https://gsentec.com" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  robots: "index, follow",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
