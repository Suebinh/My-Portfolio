import type { Metadata } from "next"
import { Cormorant_Garamond, DM_Sans } from "next/font/google"
import "./globals.css"
import Cursor from './cursor'
import Image from "next/image"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant"
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans"
})

export const metadata: Metadata = {
  title: "Suebin's Portfolio"
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className={`${cormorant.variable} ${dmSans.variable} font-[family-name:var(--font-dm-sans)] min-h-full flex flex-col`}>
        <Cursor />
        <nav className="flex justify-between items-center px-5 py-0 fixed top-0 w-full bg-taupe-100 z-50">
          <a href="/">
            <Image src="/logo.png" 
              alt="Suebin Hur logo" 
              width={300} 
              height={300} 
              className="w-35 h-35"/>
          </a>
          <div className="flex gap-6">
            <a href="/about" className="text-[15px] text-black hover:text-[#e68bbe] transition">About</a>
            <a href="#work" className="text-[15px] text-black hover:text-[#e68bbe] transition">Work</a>
            <a href="/studio" className="text-[15px] text-black hover:text-[#e68bbe] transition">My Studio</a>
            <a href="#contact" className="text-[15px] text-black hover:text-[#e68bbe] transition">Contact</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}