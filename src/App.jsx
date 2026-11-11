import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

function Nav() {
  return (
    <nav className="flex gap-6 px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
      <Link
        to="/"
        className={({ isActive }) =>
          isActive ? 'text-purple-600 dark:text-purple-400 font-medium' : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
        }
      >
        Home
      </Link>
      <Link
        to="/about"
        className={({ isActive }) =>
          isActive ? 'text-purple-600 dark:text-purple-400 font-medium' : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
        }
      >
        About
      </Link>
      <Link
        to="/contact"
        className={({ isActive }) =>
          isActive ? 'text-purple-600 dark:text-purple-400 font-medium' : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
        }
      >
        Contact
      </Link>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
