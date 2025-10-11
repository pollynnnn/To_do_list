import React, { useState } from 'react'

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('arrived')

  const currentOrders = [
    { id: 1, date: '2024-01-15', status: 'В пути', total: 1050, items: ['Черный хлеб x2', 'Яблоки x1'] },
    { id: 2, date: '2024-01-14', status: 'Готовится', total: 700, items: ['Молоко x1', 'Сыр x1'] }
  ]

  const arrivedOrders = [
    { id: 3, date: '2024-01-10', status: 'Доставлен', total: 350, items: ['Черный хлеб x1'] },
    { id: 4, date: '2024-01-08', status: 'Доставлен', total: 1200, items: ['Овощи x3', 'Фрукты x2'] }
  ]

  const orders = activeTab === 'current' ? currentOrders : arrivedOrders

  return (
    <div className="orders-page">
      <h2 className="orders-page__title">Мои заказы</h2>
      
      <div className="orders-tabs">
        <button 
          className={`orders-tab ${activeTab === 'current' ? 'orders-tab--active' : ''}`}
          onClick={() => setActiveTab('current')}
        >
          Текущие
        </button>
        <button 
          className={`orders-tab ${activeTab === 'arrived' ? 'orders-tab--active' : ''}`}
          onClick={() => setActiveTab('arrived')}
        >
          Пришедшие
        </button>
      </div>
      
      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-card__header">
              <div className="order-card__info">
                <div className="order-card__id">Заказ #{order.id}</div>
                <div className="order-card__date">{order.date}</div>
              </div>
              <div className={`order-card__status order-card__status--${order.status.toLowerCase().replace(' ', '-')}`}>
                {order.status}
              </div>
            </div>
            <div className="order-card__items">
              {order.items.map((item, index) => (
                <div key={index} className="order-item">{item}</div>
              ))}
            </div>
            <div className="order-card__footer">
              <div className="order-card__total">{order.total}руб.</div>
              <button className="order-card__btn">Подробнее</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
