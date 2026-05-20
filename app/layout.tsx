import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Raid Protection AI — Stop Coordinated Attacks Instantly',
  description: 'AI-powered bot that monitors join patterns and message velocity to automatically detect and mitigate coordinated Discord server raids.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fcbc0b1f-2202-48fa-8ee1-77fdb2d7252d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
