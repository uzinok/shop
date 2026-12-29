import { Link, useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { formatPrice } from "../utils/formatPrice";
import { useCart } from "../context/CartContext";
import styles from "./Product.module.css";

export default function Product() {
  const { id } = useParams();
  const product = getProductById(id);
  const { addItem } = useCart();

  if (!product) {
    return (
      <section>
        <h1 className={styles.title}>Товар не найден</h1>
        <Link to="/" className={styles.back}>
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <Link to="/" className={styles.back}>
        ← Каталог
      </Link>
      <h1 className={styles.title}>{product.name}</h1>
      <p className={styles.description}>{product.description}</p>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <button type="button" className={styles.button} onClick={() => addItem(product)}>
        В корзину
      </button>
    </section>
  );
}
