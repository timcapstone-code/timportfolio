import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import About from './pages/About'
import Work from './pages/Work'
import Resume from './pages/Resume'  
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Work" element={<Work />} />
        <Route path="/Resume" element={<Resume />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}

export default App