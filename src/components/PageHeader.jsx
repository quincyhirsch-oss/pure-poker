import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

// Inner-page header: plain title block that flows straight into the page content.
// (2026-12-20: Quincy removed the moving grid, the cursor lens and the divider line,
// and asked for the header and content to share one left edge with tighter spacing.)
export default function PageHeader({ eyebrow, title, lede, children }) {
  return (
    <section className="relative pt-36 md:pt-40 pb-10 md:pb-12">
      <div className="wrap">
        {eyebrow && (
          <motion.p className="eyebrow mb-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1, ease }}>
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 className="h-display max-w-4xl" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18, ease }}>
          {title}
        </motion.h1>
        {lede && (
          <motion.p className="lede mt-6 max-w-2xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32, ease }}>
            {lede}
          </motion.p>
        )}
        {children && (
          <motion.div className="mt-8" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.44, ease }}>
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
