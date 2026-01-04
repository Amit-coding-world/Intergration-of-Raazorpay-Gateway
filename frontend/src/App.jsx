import React from 'react'
import Products from './components/Products'
import productsData from './components/data'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import PaymentSuccess from './components/PaymentSuccess'

function App() {
  return (
    <Router>
    <Routes>
      <Route path="/" element={<Products products={productsData}/>}/>
      <Route path='/paymentSuccess' element={<PaymentSuccess/>}/>
    </Routes>
    </Router>
  )
}

export default App