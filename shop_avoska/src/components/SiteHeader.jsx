import React from 'react'
import Logo from '../assets/solar_bag-2-bold.png'
import { NavLink } from 'react-router-dom'

export default function SiteHeader({ showAuth, onOpenAuth }) {
  return (
    <header className="site-header">
      <div className="site-header__container">
        <NavLink className="site-header__brand" to="/catalog">
          <img src={Logo} alt="Лого" className="site-header__logo" onError={(e) => { e.currentTarget.style.display = 'none' }} />
          Авоська
        </NavLink>
        <nav className="site-header__nav">
          <NavLink className="site-header__link" to="/catalog">Каталог</NavLink>
          <NavLink className="site-header__link" to="/cart">Корзина</NavLink>
          <NavLink className="site-header__link" to="/profile">Профиль</NavLink>
        </nav>
        {showAuth && (
          <button onClick={onOpenAuth} className="site-header__btn">Войти/Регистрация</button>
        )}
      </div>
    </header>
  )
}


