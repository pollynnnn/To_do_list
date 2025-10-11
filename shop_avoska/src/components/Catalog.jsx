import React from 'react'
import bread from '../assets/black_bread.png'
import apples from '../assets/image 2.png'

const products = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  title: 'Черный хлеб',
  desc: 'чёрный сочный мягкий хлебушек испеченный с любовью',
  price: 350,
  image: i % 2 === 0 ? bread : apples,
}))

export default function Catalog() {
  return (
    <div className="catalog-page">
      <div className="catalog">
        {products.map(p => (
          <div key={p.id} className="catalog__item">
            <div className="product-card">
              <img src={p.image} className="product-card__image" alt={p.title} />
              <div className="product-card__body">
                <div className="product-card__price">{p.price}руб.</div>
                <h5 className="product-card__title">{p.title}</h5>
                <p className="product-card__desc">{p.desc}</p>
                <button className="product-card__btn">добавить в корзину</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


