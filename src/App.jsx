import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddTeam from './components/AddTeam'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewTeam from './components/ViewTeam'
import HomePage from './components/HomePage'
import NavBar from './components/NavBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/add' element={<AddTeam/>}/>
        <Route path='/view' element={<ViewTeam/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
