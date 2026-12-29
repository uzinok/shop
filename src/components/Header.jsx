import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "./Header.module.css";

export default function Header() {
  const { count } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          Магазин
        </NavLink>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? styles.active : styles.link
            }
          >
            Корзина
            {count > 0 && <span className={styles.count}>{count}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
