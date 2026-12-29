import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import { useCart } from "../context/CartContext";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className={styles.card}>
      <h2 className={styles.name}>
        <Link to={`/product/${product.id}`}>{product.name}</Link>
      </h2>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <button type="button" className={styles.button} onClick={() => addItem(product)}>
        В корзину
      </button>
    </article>
  );
}
