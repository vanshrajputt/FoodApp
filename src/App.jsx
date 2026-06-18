import React from 'react'
import Fotter from './components/Fotter'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'

// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Homepage from './pages/Homepage'


export const App = () => {
  return (
    <>
    <Navbar></Navbar>
  
   
    <Routes>
      <Route path='/'element={<Homepage></Homepage>}></Route>
      {/* <Route path='/*' element={<Error></Error>}></Route> */}
      {/* <Route path='/about' element={<About></About>}></Route> */}
      </Routes>
    
    <Fotter></Fotter>
    </>

  )
}
export default App
