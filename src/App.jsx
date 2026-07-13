import AnnouncementBar from './components/AnnouncementBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import TemplatesSection from './components/TemplatesSection'
import LearnByExample from './components/LearnByExample'
import CtaSection from './components/CtaSection'
import Testimonials from './components/Testimonials'
import FeaturesGrid from './components/FeaturesGrid'
import Faq from './components/Faq'
import FromTheDocs from './components/FromTheDocs'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-night">
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <TemplatesSection />
        <LearnByExample />
        <CtaSection />
        <Testimonials />
        <FeaturesGrid />
        <Faq />
        <FromTheDocs />
      </main>
      <Footer />
    </div>
  )
}
