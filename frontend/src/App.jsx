import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'
import Hero from '@/components/sections/Hero'
import IntroBand from '@/components/sections/IntroBand'
import Stack from '@/components/sections/Stack'
import Work from '@/components/sections/Work'
import { useApiData } from '@/hooks/useApiData'
import { getProjects, getSkills } from '@/services/api'

export default function App() {
  const projects = useApiData(getProjects)
  const skills = useApiData(getSkills)

  return (
    <main>
      <Navbar projectCount={projects.length} />
      <Hero />
      <IntroBand />
      <Work projects={projects} />
      <About />
      <Stack skills={skills} />
      <Contact />
      <Footer />
    </main>
  )
}
