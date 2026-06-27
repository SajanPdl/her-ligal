import { FloatingChatbot } from './components/FloatingChatbot'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TrustBar } from './components/TrustBar'
import { LegalCategories } from './components/LegalCategories'
import { AIAssistant } from './components/AIAssistant'
import { DocumentGenerator } from './components/DocumentGenerator'
import { WomenSupport } from './components/WomenSupport'
import { KnowledgeHub } from './components/KnowledgeHub'
import { LawyerDirectory } from './components/LawyerDirectory'
import { EmergencyHelp } from './components/EmergencyHelp'
import { DashboardPreview } from './components/DashboardPreview'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBar />
      <LegalCategories />
      <AIAssistant />
      <DocumentGenerator />
      <WomenSupport />
      <KnowledgeHub />
      <LawyerDirectory />
      <EmergencyHelp />
      <DashboardPreview />
      <FinalCTA />
      <Footer />
      <FloatingChatbot />
    </div>
  )
}
