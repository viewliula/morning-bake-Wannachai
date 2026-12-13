import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Products from './pages/Products'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

       <Route path="/products" element={<Products />} />

      <Route path="/about" element={<About />} />

      <Route path="*" element={<NotFound />} />
      

    </Routes>
  )
}

export default App