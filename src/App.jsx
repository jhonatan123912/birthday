import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import WelcomePage from './pages/WelcomePage'
import GalleryPage from './pages/GalleryPage'
import GiftPage from './pages/GiftPage'
import FloatingPetals from './components/FloationPetals'

export default function App() {
  const [isAuthed, setIsAuthed] = useState(false)

  return (
    <BrowserRouter>
      <FloatingPetals />
      <Routes>
        <Route path="/" element={<AuthPage onSuccess={() => setIsAuthed(true)} />} />
        <Route path="/welcome" element={isAuthed ? <WelcomePage /> : <Navigate to="/" />} />
        <Route path="/gallery" element={isAuthed ? <GalleryPage /> : <Navigate to="/" />} />
        <Route path="/gift" element={isAuthed ? <GiftPage /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}