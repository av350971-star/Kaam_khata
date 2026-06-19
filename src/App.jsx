import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import LogWork from './pages/LogWork.jsx'
import ProofCard from './pages/ProofCard.jsx'
import Confirm from './pages/Confirm.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/confirm/:id" element={<Confirm />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/log" element={<LogWork />} />
        <Route path="/proof" element={<ProofCard />} />
      </Route>
    </Routes>
  )
}
