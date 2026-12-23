
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import SundayService from './pages/SundayService'
import PrayerGathering from './pages/PrayerGathering'
import CellGroup from './pages/CellGroup'
import CellGroupDetails from './pages/CellGroupDetails'
import Dashboard from './pages/Dashboard'
import Administration from './pages/Administration'
import Signin from './pages/Signin'
import Signup from './pages/Signup'

function App() {
  return (
    <Routes>
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup/>} />
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sunday-service" element={<SundayService />} />
        <Route path="/prayer-gathering" element={<PrayerGathering />} />
        <Route path="/cell-group" element={<CellGroup />} />
        <Route path="/cell-group/:id" element={<CellGroupDetails />} />
        <Route path="/administration" element={<Administration/>} /> 
      </Route>
    </Routes>
  )
}

export default App