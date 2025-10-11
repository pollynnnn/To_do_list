import React, { useMemo, useState } from 'react'

export default function AuthModal({ open, mode = 'login', onClose, onSubmit, onToggleMode }) {
  const [form, setForm] = useState({ login: '', name: '', password: '', email: '', phone: '' })

  const isRegister = mode === 'register'
  const title = useMemo(() => (isRegister ? 'Регистрация' : 'Вход'), [isRegister])

  if (!open) return null

  function handleChange(event) {
    const { name, value } = event.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit?.(form)
  }

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={e => e.stopPropagation()}>
        <button className="auth-modal__close" onClick={onClose}>×</button>
        <h3 className="auth-title">{title}</h3>
        <div className="auth-hint">
          {isRegister ? 'Уже есть аккаунт? ' : 'Еще нет аккаунта? '}
          <button className="auth-link" onClick={onToggleMode}>
            {isRegister ? 'войти' : 'зарегистрируйтесь'}
          </button>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <input 
            className="auth-input" 
            name="login" 
            placeholder="Логин" 
            value={form.login} 
            onChange={handleChange}
            required
          />
          {isRegister && (
            <input 
              className="auth-input" 
              name="name" 
              placeholder="ФИО" 
              value={form.name} 
              onChange={handleChange}
              required
            />
          )}
          <input 
            className="auth-input" 
            type="password" 
            name="password" 
            placeholder="Пароль" 
            value={form.password} 
            onChange={handleChange}
            required
          />
          {isRegister && (
            <>
              <input 
                className="auth-input" 
                type="email" 
                name="email" 
                placeholder="Почта" 
                value={form.email} 
                onChange={handleChange}
                required
              />
              <input 
                className="auth-input" 
                name="phone" 
                placeholder="Телефон" 
                value={form.phone} 
                onChange={handleChange}
                required
              />
            </>
          )}
          <div className="auth-actions">
            <button type="submit" className="auth-submit">
              {isRegister ? 'зарегистрироваться' : 'войти'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


