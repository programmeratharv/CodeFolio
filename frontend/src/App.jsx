import { BrowserRouter, Routes, Route} from 'react-router-dom'


import Dashboard from './pages/Dashboard'
import Preview from './pages/Preview'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'


function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route 
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
              />
            
             <Route path="/preview" element={<Preview />} />

              <Route path="/login" element={<Login />} />
              

              <Route path="/register" element={<Register />} />

             <Route path="/:username" element={<Preview />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App