import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

// Line drawing of a 9-seat poker table that draws itself in behind the header (option E, picked 2026-12-21).
// It only draws once per visit (browser tab); after that it's simply there.
const DRAWN_KEY = 'pp-table-drawn'
const alreadyDrawn = () => { try { return sessionStorage.getItem(DRAWN_KEY) === '1' } catch { return false } }

function TableOutline() {
  const [draw] = useState(() => !alreadyDrawn())
  useEffect(() => { try { sessionStorage.setItem(DRAWN_KEY, '1') } catch { /* private mode: just draws again */ } }, [])
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-6 right-6 hidden md:block md:left-10 md:right-10">
      <svg className="absolute right-0 top-1/2 h-[290px] w-[520px] min-[1600px]:h-[330px] min-[1600px]:w-[590px] -translate-y-1/2 lg:right-6" viewBox="0 0 680 380" fill="none">
        <motion.ellipse cx="340" cy="190" rx="300" ry="150" stroke="#1f7a4f" strokeOpacity=".35" strokeWidth="2"
          initial={draw ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease }} />
        <motion.ellipse cx="340" cy="190" rx="250" ry="110" stroke="#1f7a4f" strokeOpacity=".18" strokeWidth="1.5" strokeDasharray="4 6"
          initial={draw ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.3, ease }} />
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * Math.PI * 2 - Math.PI / 2
          const cx = 340 + Math.cos(a) * 330
          const cy = 190 + Math.sin(a) * 172
          return (
            <motion.circle key={i} cx={cx} cy={cy} r="15" fill="#f6f5f1" stroke="#1f7a4f" strokeOpacity=".35" strokeWidth="1.5"
              style={{ transformOrigin: `${cx}px ${cy}px` }}
              initial={draw ? { opacity: 0, scale: 0.5 } : false} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 + i * 0.06, ease }} />
          )
        })}
      </svg>
    </div>
  )
}

// Inner-page header: plain title block that flows straight into the page content.
// (2026-12-20: Quincy removed the moving grid, the cursor lens and the divider line,
// and asked for the header and content to share one left edge with tighter spacing.)
export default function PageHeader({ eyebrow, title, lede, children }) {
  return (
    <section className="relative overflow-hidden pt-36 md:pt-40 pb-10 md:pb-12">
      <div className="wrap relative">
        {/* the table sits inside the content width, so on wide screens it stays next to the title */}
        <TableOutline />
        <div className="relative">
        {eyebrow && (
          <motion.p className="eyebrow mb-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 className="h-display max-w-4xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.03, ease }}>
          {title}
        </motion.h1>
        {lede && (
          <motion.p className="lede mt-6 max-w-2xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.08, ease }}>
            {lede}
          </motion.p>
        )}
        {children && (
          <motion.div className="mt-8" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.12, ease }}>
            {children}
          </motion.div>
        )}
        </div>
      </div>
    </section>
  )
}
