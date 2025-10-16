import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { CartProvider } from "@/lib/cart-context"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Olalekan Award - Premium Nigerian Native Wear",
  description:
    "Discover authentic Nigerian traditional attire - Agbada, Ankara, Kaftan, and more. Modern elegance meets cultural heritage.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <CartProvider>{children}</CartProvider>
        {/* Analytics component removed */}
      </body>
    </html>
  )
}
