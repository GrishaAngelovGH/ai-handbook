import { Routes, Route } from 'react-router-dom'
import { useScrollToTop } from './hooks/useScrollToTop'
import Home from './pages/Home.jsx'
import StoryMode from './pages/StoryMode.jsx'
import Glossary from './pages/Glossary.jsx'
import Features from './pages/Features.jsx'
import AgenticWorkflow from './pages/AgenticWorkflow.jsx'

function App() {
  useScrollToTop()

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/story-mode" element={<StoryMode />} />
      <Route path="/glossary" element={<Glossary />} />
      <Route path="/features" element={<Features />} />
      <Route path="/agentic-workflow" element={<AgenticWorkflow />} />
    </Routes>
  )
}

export default App
