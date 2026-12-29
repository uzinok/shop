import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import styles from "./Catalog.module.css";

export default function Catalog() {
  return (
    <section>
      <h1 className={styles.title}>Каталог</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
