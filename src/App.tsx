import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/home/Home'
import About from './pages/about/About'
import Projects from './pages/projects/Projects'
import ProjectDetail from './pages/project-detail/ProjectDetail'
import Code from './pages/code/Code'
import Skills from './pages/skills/Skills'
import Contact from './pages/contact/Contact'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/code" element={<Code />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<h1 className="text-5xl font-semibold">Page not found</h1>} />
      </Routes>
    </Layout>
  )
}