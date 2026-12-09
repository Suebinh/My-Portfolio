'use client'
import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"

// NavBar Hover Color Change
function NavLink({href, children}: {href:string, children:React.ReactNode}) {
  return(
    <a href={href} className="text-sm text-black hover:text-rose-300 transition">
      {children}
    </a>
  )
}

// Hover Pop-ups
function SquishText({ text }: { text: string }) {
  const letters = text.split('')
  const [tooltip, setTooltip] = useState<{x: number, y: number, word: string} | null>(null)

  const letterTraits: Record<string, string> = {
    'S': 'Strategic Storyteller',
    'u': 'User-obsessed',
    'e': 'Empathetic',
    'b': 'Bold',
    'i': 'Intentional',
    'n': 'Nuanced',
    'H': 'Human-centered',
    'r': 'Results-driven'
  }

  const handleMouseMove = (index: number, e: React.MouseEvent, letter: string) => {
    const spans = document.querySelectorAll('.squish-letter')
    spans.forEach((span, i) => {
      const distance = Math.abs(i - index)
      const scale = Math.max(0.6, 1 - distance * 0.15)
      ;(span as HTMLElement).style.transform = `scaleY(${scale})`
      ;(span as HTMLElement).style.opacity = `${Math.max(0.5, scale)}`
    })

    if (letterTraits[letter]) {
      setTooltip({ x: e.clientX, y: e.clientY, word: letterTraits[letter] })
    } else {
      setTooltip(null)
    }
  }

  const handleMouseLeave = () => {
    const spans = document.querySelectorAll('.squish-letter')
    spans.forEach((span) => {
      ;(span as HTMLElement).style.transform = 'scaleY(1)'
      ;(span as HTMLElement).style.opacity = '1'
    })
    setTooltip(null)
  }

  return (
    <>
      {/*Speech Bubbles*/}
      {tooltip && (
        <span
          className="fixed text-[18px] px-3 py-1.5 rounded-2xl rounded-bl-none whitespace-nowrap pointer-events-none transition-all duration-150 z-50"
          style={{
            left: tooltip.x + 12,
            top: tooltip.y - 40,
            
            // Base glassy speech bubble effect 
            backgroundColor: 'rgba(255, 255, 255, 0.25)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            
            // 3D glossy effect
            background: 'linear-gradient(135deg, rgba(251, 215, 248, 0.45) 0%, rgba(255,255,255,0.1) 100%)',
            
            // Glassy border
            border: '1px solid rgba(0, 0, 0, 0.85)',
            
            // Shadow
            boxShadow: `
              0 8px 32px rgba(154,154,154, 0.75),
              0 2px 8px rgba(187, 187, 187, 0.08),
              inset 0 1px 0 rgba(255,255,255,0.8),
              inset 0 -1px 0 rgba(255,255,255,0.2)
            `,
            color: '#444444',
          }}
        >
          {tooltip.word}
        </span>
      )}

      <h1 className="font-[family-name:var(--font-cormorant)] text-[200px] font-semibold leading-none mb-8 flex justify-center">
        {letters.map((letter, index) => (
          <span
            key={index}
            className="squish-letter inline-block transition-all duration-300 ease-out"
            onMouseMove={(e) => handleMouseMove(index, e, letter)}
            onMouseLeave={handleMouseLeave}
            style={{ transformOrigin: 'bottom' }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </span>
        ))}
      </h1>
    </>
  )
}

export default function Home(){
  return(
    <main>
        <section id="home" className="min-h-screen relative px-10">
        <div className="absolute top-40 left-10">
          <p className="text-[14px] uppercase tracking-widest text-black">
            Based in Las Vegas, NV · Reno, NV · Seoul, Korea · Remote
          </p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <SquishText text="Suebin Hur"/>
        </div>
        <div className="absolute bottom-20 right-12 text-right">
          <p className="text-[22.5px] text-base text-black mb-1">
            Data x Strategy x Storytelling—Turning strategy into <strong><em>action</em></strong> and data into <strong><em>impact!</em></strong>
          </p>

          <p className="text-[16px] text-black">
            B.S. Information Systems & Finance · Minor in Economics
          </p>

          <p className="text-[16px] text-black mt-1">
          Current Data and Research Analyst Intern <a href ="https://consultblackswan.com/" target="_blank" rel="noopener noreferrer"><u>@BSCI</u></a>
          </p>

          <p className="text-[16px] text-black mt-1">
            Prev <a href="https://bombora.com/"target="_blank" rel="noopener noreferrer"><u>@Bombora</u></a> · <a href="https://www.instagram.com/kokohayashi" target="_blank" rel="noopener noreferrer"><u>Mirai Clinical</u></a> & <a href="https://www.instagram.com/miraiclinical/" target="_blank" rel="noopener noreferrer"><u>KokoHayashi</u></a> 
          </p>
        </div>
      </section>
    
      <div className="divider"></div>

      {/*Work Section*/}
      <section id ="work" className="px-[40px] pt-[10px] pb-[60px]">
        <h1 className ="font-[family-name:var(--font-cormorant)] text-[65px] font-semibold">
          Work
        </h1>
      
        <div className = "grid grid-cols-3 gap-8 justify-items-center max-w-[900px]">
          <Link href="/is482">
            <div className="card-group w-[250px] h-[250px]">
              <div className="work-card photo-card relative w-full h-full">
                <Image src="/work4.png" alt="IS 482 election case study" fill className="object-contain"/>
                <div className="hover-overlay">
                  <div className="text-center text-black px-4">
                    <p className="text-base font-semibold mb-1">Can TV Viewership Call an Election?</p>
                    <p className="text-xs">Classification trees · RapidMiner · IS 482 Honors</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
 
           <div className="card-group w-[250px] h-[250px]">
            <div className="work-card photo-card relative w-full h-full">
              <Image src="/work3.png" alt="Project 1" fill className="object-contain"/>
              <div className="hover-overlay">
                <div className="text-center text-black px-4">
                  <p className="text-base font-semibold mb-1">Project Title</p>
                  <p className="text-xs">BLAH BLAH BLAH</p>
                </div>
            </div>
            </div>
         </div>

         <div className="card-group relative flex-1 aspect-square max-h-[250px] max-w-[250px]">
            <div className="photo-card relative w-full h-full rounded-[10px] border border-gray-200 overflow-hidden">
              <Image src="/work2.png" alt="Project 3" fill className="object-contain"/>
            </div>
          </div>
        </div> 

        <div className = "flex gap-8 mb-8">
          <div className="card-group relative flex-1 aspect-square max-h-[250px] max-w-[250px]">
            <div className = "photo-card relative w-full h-full rounded-[10px] border-gray-200 overflow-hidden ">
              <Image src = "/work1.png" alt = "dashboard project" fill className ="object-contain"/>
            </div>
          </div>


          <div className="card-group relative flex-1 aspect-square max-h-[250px] max-w-[250px]">
            <div className="photo-card relative w-full h-full rounded-[10px] border border-gray-200 overflow-hidden">
              <Image src="/work3.png" alt="Project 3" fill className="object-contain"/>
            </div>
          </div>

          <div className="card-group relative flex-1 aspect-square max-h-[250px] max-w-[250px]">
            <div className="photo-card relative w-full h-full rounded-[10px] border border-gray-200 overflow-hidden">
              <Image src="/work2.png" alt="Project 3" fill className="object-contain"/>
            </div>
          </div>
        </div>
       
       </section>

       <div className="divider"></div>
       <section className ="pl-[40px] pt-[10px]">
        <h1 className ="font-[family-name:var(--font-cormorant)] text-[65px] font-semibold">Experience</h1>
        <div className = "flex gap-16 items-start max-w-7xl">
        </div>
       </section>


    </main>

  )
} 