import { useEffect, useState } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

// Target: June 13, 2026 at 07:00 AM Baghdad time (UTC+3)
const TARGET_DATE = new Date('2026-06-13T07:00:00+03:00')

function calculateTimeLeft(): TimeLeft {
  const diff = TARGET_DATE.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft)
  const finished = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      }}
    >
      {/* Title */}
      <h1 className="text-white text-center font-bold mb-2" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.8rem)', textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
        العد التنازلي للامتحانات الوزارية
      </h1>
      <p className="text-purple-300 text-center mb-10 text-sm md:text-base" style={{ opacity: 0.85 }}>
        ١٣ حزيران ٢٠٢٦ — الساعة ٧:٠٠ صباحاً بتوقيت بغداد
      </p>

      {finished ? (
        <div className="text-white text-3xl font-bold animate-pulse">
          🎓 لقد حان موعد الامتحانات!
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-4 md:gap-6 w-full max-w-3xl">
          {[
            { label: 'ثانية', value: timeLeft.seconds },
            { label: 'دقيقة', value: timeLeft.minutes },
            { label: 'ساعة', value: timeLeft.hours },
            { label: 'يوم', value: timeLeft.days },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-2xl py-6 px-2"
              style={{
                background: 'rgba(255,255,255,0.07)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.15)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              }}
            >
              <span
                className="font-mono font-extrabold text-white leading-none"
                style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)', textShadow: '0 0 20px rgba(167,139,250,0.7)' }}
              >
                {pad(value)}
              </span>
              <span className="text-purple-300 mt-2 text-sm md:text-base font-medium">{label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Motivational footer */}
      {!finished && (
        <p className="text-purple-200 mt-10 text-center text-sm md:text-base" style={{ opacity: 0.7 }}>
          💪 استعد جيداً — النجاح يبدأ بالتحضير
        </p>
      )}
    </div>
  )
}
