import React from 'react'

export default function ProfilePage() {
  return (
    <div className="profile-page">
      <h2 className="profile-page__title">Настройки</h2>
      
      <div className="profile-sections">
        <div className="profile-section">
          <h3 className="profile-section__title">Личная информация</h3>
          <div className="profile-form">
            <div className="form-group">
              <label className="form-label">Имя</label>
              <input type="text" className="form-input" defaultValue="Алексей" />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" defaultValue="user@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Телефон</label>
              <input type="tel" className="form-input" defaultValue="+7 926 87 78" />
            </div>
          </div>
        </div>
        
        <div className="profile-section">
          <h3 className="profile-section__title">Адрес доставки</h3>
          <div className="profile-form">
            <div className="form-group">
              <label className="form-label">Город</label>
              <input type="text" className="form-input" defaultValue="Москва" />
            </div>
            <div className="form-group">
              <label className="form-label">Адрес</label>
              <textarea className="form-textarea" defaultValue="ул. Примерная, д. 1, кв. 1"></textarea>
            </div>
          </div>
        </div>
        
        <div className="profile-actions">
          <button className="btn btn--primary">Сохранить изменения</button>
          <button className="btn btn--secondary">Изменить пароль</button>
        </div>
      </div>
    </div>
  )
}


