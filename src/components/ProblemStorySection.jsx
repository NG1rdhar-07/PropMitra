import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'

function StoryBeat({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.22 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-700 ${
        visible
          ? 'opacity-100 translate-y-0 scale-100 blur-0'
          : 'opacity-0 translate-y-8 scale-[0.98] blur-[2px]'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function AnimatedLine({ delay = 0 }) {
  const ref = useRef(null)
  const [grown, setGrown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGrown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex justify-center py-2" aria-hidden="true">
      <div
        style={{
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`w-[2px] rounded-full bg-gradient-to-b from-neutral-300 via-purple-400 to-purple-600 transition-all duration-700 ${
          grown ? 'h-12 opacity-100' : 'h-0 opacity-0'
        }`}
      />
    </div>
  )
}

export function ProblemStorySection() {
  return (
    <section className="py-10 border-t border-neutral-100 space-y-6">
      {/* Beat 1: 4–5 properties */}
      <StoryBeat className="rounded-[28px] bg-[#F5F5F7] p-6 space-y-2.5">
        <h2 className="text-[28px] font-extrabold tracking-tight leading-[1.15] text-neutral-950">
          4–5 properties.{' '}
          <span className="text-neutral-500 font-bold">In a single day.</span>
        </h2>
        <p className="text-base text-neutral-700 leading-relaxed">
          Some buyers visit 4–5 properties in one day.
        </p>
        <p className="pt-1 text-sm font-medium text-neutral-500">
          — The Economic Times (2024)
        </p>
      </StoryBeat>

      {/* Beat 2: 71% follow-ups */}
      <StoryBeat delay={80} className="rounded-[28px] bg-[#F5F5F7] p-6 space-y-2.5">
        <h2 className="text-[28px] font-extrabold tracking-tight leading-[1.15] text-neutral-950">
          71%{' '}
          <span className="text-neutral-500 font-bold">need 4+ follow-ups.</span>
        </h2>
        <p className="text-base text-neutral-700 leading-relaxed">
          Serious property leads require repeated follow-ups.
        </p>
        <p className="pt-1 text-sm font-medium text-neutral-500">
          — Privyr India Real Estate Survey (2026)
        </p>
      </StoryBeat>

      {/* Central Visual Transition: Research -> Real Challenge -> Meet PropMitra */}
      <div className="pt-2 space-y-2">
        <AnimatedLine />

        {/* Beat 3: But the real challenge... */}
        <StoryBeat delay={100} className="px-2 py-4 text-center space-y-3">
          <p className="text-sm font-bold tracking-widest uppercase text-neutral-500">
            BUT THE REAL CHALLENGE...
          </p>
          <p className="text-[26px] font-bold tracking-tight leading-[1.2] text-neutral-950">
            Every property has details.{' '}
            <span className="block mt-1 text-neutral-600">
              Every buyer has preferences.
            </span>
          </p>
        </StoryBeat>

        <div className="flex flex-col items-center py-1" aria-hidden="true">
          <AnimatedLine delay={120} />
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 text-purple-700 -mt-1">
            <ArrowDown className="h-4 w-4" />
          </div>
        </div>

        {/* Beat 4: The Solution — Meet PropMitra */}
        <StoryBeat
          delay={160}
          className="relative overflow-hidden rounded-[28px] border border-purple-200 bg-gradient-to-br from-[#F5F3FF] via-white to-[#EDE9FE] p-6 shadow-sm space-y-4"
        >
          <div className="space-y-1.5">
            <p className="text-sm font-bold tracking-widest uppercase text-purple-700">
              THE SOLUTION
            </p>
            <h3 className="text-[32px] font-extrabold tracking-tight text-neutral-950 leading-none">
              Meet PropMitra.
            </h3>
          </div>

          <div className="space-y-2 pt-1">
            {[
              'Capture every property.',
              'Recall every detail.',
              'Match the right home to every buyer.',
            ].map((line, i) => (
              <StoryBeat key={line} delay={220 + i * 90}>
                <p className="flex items-center gap-2.5 text-base font-semibold text-neutral-900">
                  <span className="h-2 w-2 rounded-full bg-purple-700 shrink-0" />
                  <span>{line}</span>
                </p>
              </StoryBeat>
            ))}
          </div>
        </StoryBeat>
      </div>
    </section>
  )
}
