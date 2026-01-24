import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import FailureHistory from './pages/FailureHistory'
import UserSearch from './pages/UserSearch'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="failure-history" element={<FailureHistory />} />
        <Route path="user-search" element={<UserSearch />} />
      </Route>
    </Routes>
  )
}

export default App
