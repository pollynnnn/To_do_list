import React, { useState } from 'react'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import Catalog from './components/Catalog.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import CartPage from './pages/CartPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import { Routes, Route, Navigate } from 'react-router-dom'
import AuthModal from './components/AuthModal.jsx'
import './App.css'

function App() {
  const [isRegistered, setIsRegistered] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  function openAuth(mode) {
    setAuthMode(mode)
    setAuthOpen(true)
  }

  function handleAuthSubmit(data) {
    // For now simulate success and mark as registered
    setIsRegistered(true)
    setAuthOpen(false)
  }

  return (
    <div className="app">
      <SiteHeader showAuth={!isRegistered} onOpenAuth={() => openAuth('login')} />

      <main className="app__main">
        <Routes>
          <Route path="/" element={<Navigate to="/catalog" replace />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/profile" element={
            <div className="main-layout">
              <div className="sidebar">
                <div className="sidebar__profile">
                  <img src="/src/assets/avatar.png" alt="Аватар" className="sidebar__avatar" />
                  <div className="sidebar__username">Имя пользователя</div>
                </div>
                <div className="sidebar__buttons">
                  <button className="sidebar__btn sidebar__btn--primary" onClick={() => window.location.href = '/orders'}>Заказы</button>
                  <button className="sidebar__btn sidebar__btn--secondary" onClick={() => window.location.href = '/settings'}>Настройки</button>
                </div>
              </div>
              <div className="content">
                <OrdersPage />
              </div>
            </div>
          } />
          <Route path="/orders" element={
            <div className="main-layout">
              <div className="sidebar">
                <div className="sidebar__profile">
                  <img src="/src/assets/avatar.png" alt="Аватар" className="sidebar__avatar" />
                  <div className="sidebar__username">Имя пользователя</div>
                </div>
                <div className="sidebar__buttons">
                  <button className="sidebar__btn sidebar__btn--primary" onClick={() => window.location.href = '/orders'}>Заказы</button>
                  <button className="sidebar__btn sidebar__btn--secondary" onClick={() => window.location.href = '/settings'}>Настройки</button>
                </div>
              </div>
              <div className="content">
                <OrdersPage />
              </div>
            </div>
          } />
          <Route path="/settings" element={
            <div className="main-layout">
              <div className="sidebar">
                <div className="sidebar__profile">
                  <img src="/src/assets/avatar.png" alt="Аватар" className="sidebar__avatar" />
                  <div className="sidebar__username">Имя пользователя</div>
                </div>
                <div className="sidebar__buttons">
                  <button className="sidebar__btn sidebar__btn--primary" onClick={() => window.location.href = '/orders'}>Заказы</button>
                  <button className="sidebar__btn sidebar__btn--secondary" onClick={() => window.location.href = '/settings'}>Настройки</button>
                </div>
              </div>
              <div className="content">
                <ProfilePage />
              </div>
            </div>
          } />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>

      {!isRegistered && <SiteFooter />}

      <AuthModal
        open={authOpen}
        mode={authMode}
        onClose={() => setAuthOpen(false)}
        onToggleMode={() => setAuthMode(m => (m === 'login' ? 'register' : 'login'))}
        onSubmit={handleAuthSubmit}
      />
    </div>
  )
}

export default App
