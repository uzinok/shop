import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";
import styles from "./Cart.module.css";

export default function Cart() {
  const { items, total, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setPlaced(true);
  };

  return (
    <section>
      <h1 className={styles.title}>Корзина</h1>

      {placed && items.length === 0 ? (
        <p className={styles.note}>
          Заказ оформлен. <Link to="/">Вернуться в каталог</Link>
        </p>
      ) : items.length === 0 ? (
        <p className={styles.note}>
          Корзина пуста. <Link to="/">Перейти в каталог</Link>
        </p>
      ) : (
        <>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                <div>
                  <Link to={`/product/${item.id}`} className={styles.name}>
                    {item.name}
                  </Link>
                  <p className={styles.meta}>
                    {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <p className={styles.lineTotal}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <div className={styles.footer}>
            <p className={styles.total}>
              Итого <span>{formatPrice(total)}</span>
            </p>
            <button type="button" className={styles.button} onClick={handleCheckout}>
              Оформить
            </button>
          </div>
        </>
      )}
    </section>
  );
}
