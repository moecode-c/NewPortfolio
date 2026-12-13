import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const NotFound = () => {
  const { pathname } = useLocation()

  return (
    <motion.section
      className="mx-auto max-w-3xl px-6 pb-20"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
    >
      <div className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-midnight/85 via-slateGlow/70 to-black/90 p-8 text-center md:p-12">
        <p className="break-all text-xs tracking-[0.3em] text-neon">{pathname}</p>
        <p className="text-7xl font-bold text-neon md:text-8xl" aria-hidden>
          404
        </p>
        <h1 className="text-3xl font-semibold text-white">Page not found</h1>
        <p className="text-slate-300">This page doesn’t exist or may have moved.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="rounded-full border border-neon/60 bg-neon/20 px-6 py-2 text-sm font-semibold uppercase tracking-wide text-neon transition-colors hover:bg-neon/30"
          >
            Back home
          </Link>
          <Link
            to="/projects"
            className="rounded-full border border-slate-700 px-6 py-2 text-sm font-semibold uppercase tracking-wide text-slate-100 transition-colors hover:border-neon/70 hover:text-neon"
          >
            View projects
          </Link>
        </div>
      </div>
    </motion.section>
  )
}

export default NotFound
