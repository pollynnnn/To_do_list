import React from 'react'
import { Link } from 'react-router-dom'

export default function RegisterPage() {
  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2 className="auth-title">Регистрация</h2>
          <p className="auth-subtitle">Создайте аккаунт для удобных покупок</p>
        </div>
        
        <form className="auth-form">
          <div className="form-group">
            <label className="form-label">Имя</label>
            <input type="text" className="form-input" placeholder="Введите имя" required />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" placeholder="Введите email" required />
          </div>
          <div className="form-group">
            <label className="form-label">Пароль</label>
            <input type="password" className="form-input" placeholder="Введите пароль" required />
          </div>
          <div className="form-group">
            <label className="form-label">Подтвердите пароль</label>
            <input type="password" className="form-input" placeholder="Подтвердите пароль" required />
          </div>
          <button type="submit" className="btn btn--primary btn--full">Зарегистрироваться</button>
        </form>
        
        <div className="auth-footer">
          <span>Уже есть аккаунт? </span>
          <Link to="/login" className="auth-link">Войти</Link>
        </div>
      </div>
    </div>
  )
}
