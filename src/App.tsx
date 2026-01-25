import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import FailureHistory from './pages/FailureHistory'
//import UserSearch from './pages/ForceBilling'
import ForceBilling from "./pages/ForceBilling";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="failure-history" element={<FailureHistory />} />
        <Route path="send-force" element={<ForceBilling />} />
      </Route>
    </Routes>
  )
}

export default App
