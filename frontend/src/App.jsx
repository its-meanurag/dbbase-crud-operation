import Navbar from './components/Navbar'
import { Routes,Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import { useThemeStore } from './store/useThemeStore'
import ContactPage from './pages/ContactPage'
import VenueList from './components/VenueList'
import VenuePage from './pages/VenuePage'




function App() {
 
  
  return (
  <div className="min-h-screen bg-base-200 trasition-colors duration-300" data-theme='forest'>

    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/venues" element={<VenuePage />} />
      

      {/* Add more routes as needed */}
      
    </Routes>

  </div>
  )
}

export default App
