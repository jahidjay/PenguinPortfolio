import { GlowBackground } from '@/components/GlowBackground'
import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ServicesSection } from '@/components/ServicesSection'
import { AboutSection } from '@/components/AboutSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { SkillsMatrix } from '@/components/SkillsMatrix'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-x-clip">
      {/* Subtle clear-ice mouse glow */}
      <GlowBackground />

      {/* Restrained atmospheric glow orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[44rem] h-[22rem] bg-sky-400/[0.06] rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-[5%] w-[30rem] h-[20rem] bg-orange-400/[0.04] rounded-full blur-[120px]" />
      </div>

      {/* Floating Pill Navbar */}
      <Navigation />

      <div className="relative z-10">
        <section id="hero">
          <HeroSection />
        </section>
        <section id="work" className="scroll-mt-20">
          <ProjectsSection />
        </section>
        <section id="services" className="scroll-mt-20">
          <ServicesSection />
        </section>
        <section id="about" className="scroll-mt-20">
          <AboutSection />
        </section>
        <section id="experience" className="scroll-mt-20">
          <ExperienceSection />
        </section>
        <section id="skills" className="scroll-mt-20">
          <SkillsMatrix />
        </section>
        <section id="contact" className="scroll-mt-20">
          <ContactSection />
        </section>
        <Footer />
      </div>
    </main>
  )
}
