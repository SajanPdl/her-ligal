import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X } from '@phosphor-icons/react'

const navLinks = [
  { label: 'Legal Topics', href: '#topics' },
  { label: 'AI Assistant', href: '#assistant' },
  { label: 'Documents', href: '#documents' },
  { label: 'Resources', href: '#resources' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center">
            <img src="/logo.jpeg" alt="Her Legal" className="h-8 w-auto" />
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-4 py-2 text-[14px] font-medium text-[#4B5563] transition-colors duration-150 hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#assistant" className="btn-ghost">Log in</a>
            <a href="#assistant" className="btn-primary">Start Legal Assistant</a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="flex md:hidden rounded-lg p-2 text-[#111827] hover:bg-[#F3F4F6]"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#E5E7EB] bg-white md:hidden"
          >
            <div className="space-y-1 px-5 pb-5 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-4 py-2.5 text-[15px] font-medium text-[#4B5563] hover:bg-[#F3F4F6]"
                >
                  {link.label}
                </a>
              ))}
              <hr className="my-2 border-[#E5E7EB]" />
              <a href="#assistant" onClick={() => setOpen(false)} className="block rounded-full px-4 py-2.5 text-[15px] font-medium text-[#4B5563] hover:bg-[#F3F4F6]">Log in</a>
              <a href="#assistant" onClick={() => setOpen(false)} className="btn-primary w-full justify-center mt-2">Start Legal Assistant</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
