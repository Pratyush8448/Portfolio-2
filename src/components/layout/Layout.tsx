import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { MotionConfig, motion } from 'framer-motion'
import { getMeta } from '../../data/meta'
import Footer from './Footer'
import Nav from './Nav'

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, key } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => { document.title = getMeta(pathname).title }, [pathname])

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <motion.main
        key={pathname}
        initial={key === 'default' ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto min-h-[70svh] max-w-[1120px] px-6 py-24 lg:px-16 lg:py-40"
      >
        {children}
      </motion.main>
      <Footer />
    </MotionConfig>
  )
}