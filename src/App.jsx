import React from 'react'
import NavBar from './components/NavBar'
import CategoryBlock from './components/CategoryBlock'
import Category from './pages/Category'
import { Route, Routes } from 'react-router-dom'
import Game from './pages/Game'

const App = () => {
  return (
    <>
      <NavBar />
      <div className="wrapper">
        <Routes>
          <Route path='/' element={<Category />} />
          <Route path='/category/:catName' element={<Game />} />
        </Routes>
      </div>
    </>
  )
}

export default App