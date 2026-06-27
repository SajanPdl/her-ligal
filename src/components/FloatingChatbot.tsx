import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkle, PaperPlaneRight, ChatCircleDots, X, Warning } from '@phosphor-icons/react'

const womenTopics = ['women','woman','girl','female','domestic violence','divorce','marriage','dowry','harassment','rape','abuse','property','inheritance','maternity','custody','gender','rights','legal','court','police','fir','widow','alimony','assault','protection','shelter','mahila','nari','law','violence']

const personalTopics = ['my husband','my wife','my case','my situation','i was','i am being','he beat','he hits','my father','my mother','my family','help me','i need help','i want to file','my children','my property','my divorce','i was raped','i was abused','my marriage']

const followUpWords = ['yes', 'no', 'okay', 'ok', 'please', 'sure', 'tell me', 'explain', 'more', 'help', 'continue', 'next', 'what', 'how', 'why', 'when']

const isFollowUp = (message: string) => followUpWords.some(word => message.toLowerCase().trim() === word || message.toLowerCase().startsWith(word))

const isWomenRelated = (message: string) => isFollowUp(message) || womenTopics.some(topic => message.toLowerCase().includes(topic.toLowerCase()))

const isPersonal = (message: string) => personalTopics.some(topic => message.toLowerCase().includes(topic.toLowerCase()))

const isAnonymous = true

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{ role: string; text: string; warning?: boolean }[]>([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    if (!isWomenRelated(input) && !isPersonal(input)) {
      setMessages(prev => [...prev, { role: 'user', text: input }, { role: 'assistant', text: 'I can only help with women-related legal questions in Nepal. Please ask about domestic violence, marriage, divorce, property rights, or harassment.' }])
      setInput('')
      return
    }

    if (isAnonymous && isPersonal(input)) {
      setMessages(prev => [...prev, { role: 'user', text: input }, { role: 'assistant', text: 'For personal legal help and to protect your privacy, please login first. Click the Login button in the navigation bar to continue.', warning: true }])
      setInput('')
      return
    }

    const q = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: q }])
    setLoading(true)
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Thank you for your question. Based on Nepali law, I can help you understand the relevant legal provisions and procedures. Would you like a step-by-step guide or help preparing a document?' }])
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ duration: 0.2 }} className="w-[350px] bg-white rounded-[24px] shadow-[0_8px_40px_rgba(17,24,39,0.15)] border border-[#E5E7EB] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E7EB] bg-gradient-to-r from-[#C8102E] to-[#8F0E20]">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                  <Sparkle size={16} weight="fill" className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Her Legal Assistant</p>
                  <p className="text-xs text-white/70">AI-powered legal guidance</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-all">
                <X size={14} className="text-white" />
              </button>
            </div>
            <div className="h-[300px] overflow-y-auto space-y-3 p-4 bg-[#FAFAFA]">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                  <div className="w-14 h-14 rounded-2xl bg-[#fef2f2] flex items-center justify-center mb-3">
                    <ChatCircleDots size={24} weight="fill" className="text-[#C8102E]" />
                  </div>
                  <p className="text-sm font-semibold text-[#111827] mb-1">Ask about women legal rights</p>
                  <p className="text-xs text-[#9CA3AF]">Try asking about divorce, harassment, or property rights</p>
                </div>
              )}
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[#C8102E] text-white rounded-[18px] rounded-br-[4px]' : msg.warning ? 'bg-[#FEF2F2] text-[#C8102E] rounded-[18px] rounded-bl-[4px] border border-[#FECACA]' : 'bg-white text-[#111827] rounded-[18px] rounded-bl-[4px] shadow-sm border border-[#E5E7EB]'}`}>
                    {msg.warning && <Warning size={14} className="inline mr-1" />}
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-[18px] rounded-bl-[4px] px-4 py-3 shadow-sm border border-[#E5E7EB]">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="h-2 w-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="h-2 w-2 rounded-full bg-[#9CA3AF] animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <form onSubmit={handleSubmit} className="border-t border-[#E5E7EB] p-3 bg-white">
              <div className="flex gap-2">
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a legal question..." className="w-full rounded-[14px] border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-2.5 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C8102E] focus:outline-none focus:ring-2 focus:ring-[#C8102E]/10" />
                <button type="submit" className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#C8102E] text-white hover:bg-[#8F0E20] transition-all">
                  <PaperPlaneRight size={15} weight="fill" />
                </button>
              </div>
              <p className="mt-1.5 text-[10px] text-[#9CA3AF] text-center">Women legal guidance for Nepal</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button onClick={() => setIsOpen(!isOpen)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C8102E] text-white shadow-[0_4px_20px_rgba(200,16,46,0.4)] hover:bg-[#8F0E20] transition-all">
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}><X size={22} /></motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}><ChatCircleDots size={22} weight="fill" /></motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
