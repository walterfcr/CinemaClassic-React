import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Slider from './components/Slider'
import Content from './components/Content'
import Footer from './components/Footer'
import WeeklyPage from './components/WeeklyPage'
import Contacto from './pages/Contacto'
import Nosotros from './pages/Nosotros'
import Dulceria from './pages/Dulceria'
import MovieDetails from './pages/MovieDetails'
import BuyTicket from './pages/BuyTicket'
import Login from './pages/Login'
import Register from './pages/Register'
import MyTickets from './pages/MyTickets'
import TicketPage from './pages/TicketPage'
import './App.css'

function App() {
  const location = useLocation()
  const state = location.state

  const backgroundLocation = state?.backgroundLocation

  return (
    <>
      <Navbar />

      <Routes location={backgroundLocation || location}>
        <Route
          path="/"
          element={
            <>
              <Slider />
              <Content />
            </>
          }
        />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/dulceria" element={<Dulceria />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/semanal/:day" element={<WeeklyPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/ticket/:id" element={<TicketPage />} />
        <Route
          path="/mis-boletos"
          element={
            <ProtectedRoute>
              <MyTickets />
            </ProtectedRoute>
          }
        />
      </Routes>

      <AnimatePresence>
        {location.pathname.startsWith('/movie/') && (
          <Routes>
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        )}

        {location.pathname.startsWith('/buy/') && (
          <Routes>
            <Route
              path="/buy/:id"
              element={
                <ProtectedRoute>
                  <BuyTicket />
                </ProtectedRoute>
              }
            />
          </Routes>
        )}
      </AnimatePresence>

      <Footer />
    </>
  )
}

export default App
