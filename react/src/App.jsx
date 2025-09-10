import { useState, useEffect } from 'react'
import styles from './App.module.css'
import ProductList from './components/ProductList';

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Iphone 14 Pro",
      price: 1200,
      img: "https://www.apple.com/newsroom/images/product/iphone/standard/Apple_iPhone-14-Pro-lineup_09132022.jpg.large.jpg",
      description: "Смартфон Apple с процессором A15 Bionic"
    },
    {
      id: 2,
      name: "Samsung Galaxy S23 Ultra",
      price: 1300,
      img: "https://upload.wikimedia.org/wikipedia/commons/0/06/Galaxy_S23_Ultra.png",
      description: "Флагман Samsung с камерой 200 Мп"
    },
    {
      id: 3,
      name: "Google Pixel 7",
      price: 990,
      img: "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-7-1.jpg",
      description: "Google Pixel с чистым Android"
    }
  ];

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) {
        if (exist.quantity >= 5) return prev; // ограничение 5 шт.
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity < 5
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = totalPrice > 2000 ? totalPrice * 0.1 : 0;
  const finalPrice = totalPrice - discount;

  return (
    <div className={styles.container}>
      <h1>Список товаров</h1>
      <ProductList products={products} addToCart={addToCart} />

      <h2>🛒 Корзина ({cart.length} товара)</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            <img src={item.img} alt={item.name} width="40" />
            {item.name} - {item.price}$ × {item.quantity} ={" "}
            {item.price * item.quantity}$
            <button onClick={() => decreaseQuantity(item.id)}>-</button>
            <button onClick={() => increaseQuantity(item.id)}>+</button>
            <button onClick={() => removeFromCart(item.id)}>Удалить</button>
          </li>
        ))}
      </ul>

      {cart.length > 0 && (
        <>
          <h3>Общая сумма: {totalPrice}$</h3>
          {discount > 0 && <h3>Скидка: {discount}$</h3>}
          <h2>Итого к оплате: {finalPrice}$</h2>
          <button onClick={() => setCart([])}>Очистить корзину</button>
        </>
      )}
    </div>
  );
}

export default App;
