import { useEffect, useState } from 'react'
import WaterParticles from './WaterParticles'

const DURATION = 5000

const Welcome = ({ onFinish }) => {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const start = performance.now()
    let raf = 0
    let done = false

    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / DURATION) * 100)
      setProgress(pct)
      if (pct >= 100 && !done) {
        done = true
        setLeaving(true)
        window.setTimeout(onFinish, 650)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onFinish])

  const enter = () => {
    if (leaving) return
    setLeaving(true)
    window.setTimeout(onFinish, 450)
  }

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-navy-900 transition-opacity duration-700 ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <WaterParticles />
      <div className='absolute inset-0 bg-grid opacity-40' />

      <div className='relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center'>
        <div className='welcome-badge mb-8 flex items-center gap-3 rounded-full border border-lime/25 bg-lime/[0.06] px-5 py-2'>
          <span className='relative flex h-2 w-2'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70' />
            <span className='relative inline-flex h-2 w-2 rounded-full bg-lime' />
          </span>
          <span className='text-[11px] font-semibold uppercase tracking-[0.32em] text-lime'>
            Welcome
          </span>
        </div>

        <h1 className='font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-cloud leading-[1.05]'>
          <span
            className='welcome-word block'
            style={{ animationDelay: '0.15s' }}
          >
            Hi, I&apos;m
          </span>
          <span
            className='welcome-word welcome-name block text-lime'
            style={{ animationDelay: '0.45s' }}
          >
            Rahel Temesgen
          </span>
        </h1>

        <div className='welcome-line mt-8 h-px w-56 overflow-hidden bg-white/10'>
          <div
            className='h-full bg-lime transition-[width] duration-75 ease-linear'
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type='button'
          onClick={enter}
          className='welcome-enter mt-8 cursor-pointer text-xs font-semibold uppercase tracking-[0.28em] text-cloud-dim transition-colors duration-300 hover:text-lime'
        >
          Personal portfolio
        </button>
      </div>
    </div>
  )
}

export default Welcome
