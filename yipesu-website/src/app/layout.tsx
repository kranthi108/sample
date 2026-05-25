import type { Metadata } from 'next'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'

export const metadata: Metadata = {
  title: 'YIPESU - Young India Physical Education and Sports University',
  description: "India's first dedicated sector-specific public sports university. Established under the YIPESU Act, 2025 by the Government of Telangana.",
  keywords: 'YIPESU, sports university, physical education, Telangana, India, UGC, NEP 2020',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
