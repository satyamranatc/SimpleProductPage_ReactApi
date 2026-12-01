import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'

import NavBar from "./components/NavBar.jsx"
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Details from "./pages/Details.jsx"

export default function App() {
  return (
    <div>
      <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path='/products' element = {<Products/>}/>
        <Route path='/details/:id' element = {<Details/>}/>

      </Routes>
      </BrowserRouter>
    </div>
  )
}
