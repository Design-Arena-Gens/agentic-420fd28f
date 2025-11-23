import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blonde Vrouwen Gallery',
  description: 'Een prachtige galerij van blonde vrouwen',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  )
}
