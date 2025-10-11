import React from 'react'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2 className="auth-title">Вход в аккаунт</h2>
          <p className="auth-subtitle">Войдите, чтобы продолжить покупки</p>
        </div>
        
        <form className="auth-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" placeholder="Введите email" required />
          </div>
          <div className="form-group">
            <label className="form-label">Пароль</label>
            <input type="password" className="form-input" placeholder="Введите пароль" required />
          </div>
          <button type="submit" className="btn btn--primary btn--full">Войти</button>
        </form>
        
        <div className="auth-footer">
          <span>Нет аккаунта? </span>
          <Link to="/register" className="auth-link">Зарегистрироваться</Link>
        </div>
      </div>
    </div>
  )
}
