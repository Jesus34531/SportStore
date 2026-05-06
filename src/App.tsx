import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Guantes from './pages/Guantes'
import Camisolas from './pages/Camisolas'
import Otros from './pages/Otros'
import './App.css'

type Page = 'home' | 'guantes' | 'camisolas' | 'otros'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />
      case 'guantes': return <Guantes />
      case 'camisolas': return <Camisolas />
      case 'otros': return <Otros />
    }
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App