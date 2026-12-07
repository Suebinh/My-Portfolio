'use client'
import Image from "next/image"
import { useState, useEffect } from 'react'

const greetings = [
  "Hello, it's nice to meet you!",
  "안녕하세요, 만나서 반가워요!",
  "はじめまして！よろしくね！",
  "你好，很高兴认识你！",
  "Bonjour, ravie de te rencontrer!",
  "Hola, Mucho Gusto!",
  "مرحباً، يسعدني لقاؤك!",
  "नमस्ते, आपसे मिलकर अच्छा लगा!",
]

function TypewriterText() {
  const [displayText, setDisplayText] = useState('')
  const [greetingIndex, setGreetingIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
  const currentGreeting = greetings[greetingIndex]
  let timeout: ReturnType<typeof setTimeout>

  if (!isDeleting && displayText === currentGreeting) {
    timeout = setTimeout(() => setIsDeleting(true), 1500)
  } else if (isDeleting && displayText === '') {
    
    //finished deleting — move to next
    timeout = setTimeout(() => {
      setIsDeleting(false)
      setGreetingIndex((prev) => (prev + 1) % greetings.length)
    }, 300)
  } else if (isDeleting) {

    // delete one letter
    timeout = setTimeout(() => {
      setDisplayText(currentGreeting.slice(0, displayText.length - 1))
    }, 40)
  } else {
    timeout = setTimeout(() => {
      setDisplayText(currentGreeting.slice(0, displayText.length + 1))
    }, 80)
  }
  return () => clearTimeout(timeout)
}, [displayText, isDeleting, greetingIndex])

  return (
    <h1 className="font-[family-name:var(--font-cormorant)] text-[65px] font-semibold min-h-[80px]">
      {displayText}
      <span className="animate-pulse">|</span>
    </h1>
  )
}

export default function About() {
  return (
    <main className="min-h-screen px-8 py-40">

      <TypewriterText />

      <div className="flex gap-16 items-start max-w-7xl">

        {/* Image card */}
        <div className="card-group relative w-96 h-[550px] flex-shrink-0">
          <div className="photo-card relative w-full h-full rounded-[10px] border border-gray-300 overflow-hidden">
            <Image
              src="/AboutProfilePic.jpg"
              alt="Suebin Hur profile picture"
              fill
              className="object-cover transition-transform duration-500"
            />
            <div className="hover-overlay">
              <div className="text-center text-black px-6">
                <p className="text-lg font-semibold mb-2">Fun fact: My name, Suebin (수빈), is made up of two Korean characters that translates to bright and beautiful.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-6">
          <p className="text-[17px] text-black leading-relaxed">
            I'm not here to walk you through my resume or drop enough buzzwords to convince you I'm a "results-driven team player." You've probably seen enough of that already.
            I'm here to give you a glimpse into who I am, so we can connect on a more personal level :).
          </p>
          <p className="text-[17px] text-black leading-relaxed">
            My name is Suebin Hur, and I am a senior at the University of Nevada, Reno, double-majoring in Information Systems
            and Finance. I'm also a first-generation college student and pink-lover to my core (every accessory I own is pink).
            I make decisions the way I do everything else: deliberately. During my senior year of high school, I withdrew
            my acceptance to Northwestern University after paying a non-refundable dorm deposit and chose to attend my state school instead.
            This decision was a calculated bet on long-term financial sustainability over prestige. That's just how my brain works.
          </p>
          <p className="text-[17px] text-black leading-relaxed">
            Off the clock, I'm the person dragging friends to try a new cafe menu, hunting for the best photobooth in every city I visit,
            and saying yes to opportunities before I've fully thought them through (and figuring it out later… responsibly, of course!).
            Curiosity is my default nature.
          </p>
          <p className="text-[17px] text-black leading-relaxed">
            That same energy is what I bring to my work. I'm drawn to problems that sit at the edge of
            data and human behavior, where the numbers tell you what and the people tell you why. I've
            built things and broken many things (like accidentally breaking a cup from my mom's teacup collection… sorry, Mom).
            Across project management, data analytics, research, digital marketing, and strategy, I have learned that what we
            create can move people. That (and food) is the spark that keeps me going!
          </p>
        </div>

      </div>

      <div className="divider"></div>

    </main>
  )
}