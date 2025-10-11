import React from 'react'

export default function CartPage() {
  const cartItems = [
    { id: 1, name: 'Черный хлеб', price: 350, quantity: 2, image: '/src/assets/black_bread.png' },
    { id: 2, name: 'Яблоки', price: 200, quantity: 1, image: '/src/assets/image 2.png' }
  ]

  return (
    <div className="cart-page">
      <h2 className="cart-page__title">Корзина</h2>
      
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item__image" />
            <div className="cart-item__info">
              <h3 className="cart-item__name">{item.name}</h3>
              <div className="cart-item__price">{item.price}руб.</div>
            </div>
            <div className="cart-item__quantity">
              <button className="quantity-btn">-</button>
              <span className="quantity-value">{item.quantity}</span>
              <button className="quantity-btn">+</button>
            </div>
            <div className="cart-item__total">{item.price * item.quantity}руб.</div>
            <button className="cart-item__remove">×</button>
          </div>
        ))}
      </div>
      
      <div className="cart-summary">
        <div className="cart-total">
          <span>Итого: </span>
          <span className="cart-total__amount">900руб.</span>
        </div>
        <button className="cart-checkout">Оформить заказ</button>
      </div>
    </div>
  )
}


