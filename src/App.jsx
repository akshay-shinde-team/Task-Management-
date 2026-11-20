import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Routes, Route } from 'react-router-dom'
import Mainlayout from './components/layout/Mainlayout'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Tasks from './pages/Tasks'
import  Kanban  from './pages/Kanban'
import Calendar from './pages/Calendar'
import Team from './pages/Team'
import Settings from './pages/Settings'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
        <Route element={<Mainlayout/>} >
        <Route path='/' element={<Dashboard/>} />
        <Route path='/projects' element={<Projects/>} />
        <Route path='/tasks' element={<Tasks/>}/>
        <Route path='/kanban' element={<Kanban/>}/>
        <Route path='/calendar' element={<Calendar/>}/>
        <Route path='/team' element={<Team/>}/>
        <Route path='/settings' element={<Settings/>}/>
        
        </Route>


    </Routes>
  )
}

export default App
