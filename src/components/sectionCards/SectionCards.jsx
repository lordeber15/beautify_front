import Card from "../card/Card";
import styles from "./SectionCards.module.css";
import ui from "../../styles/ui.module.css";

//* Título, enlace opcional y una fila con los productos mejor valorados
function SectionCards({ title, products, limit = 4, children }) {
  // primero los que tienen foto: ni imágenes de relleno ni las de clinique.com, que ya no existen
  const isPlaceholder = ({ image }) => !image || /placehold|clinique\.com/.test(image);
  const best = [...products]
    .sort((a, b) => isPlaceholder(a) - isPlaceholder(b) || b.rate - a.rate)
    .slice(0, limit);
  if (!best.length) return null;
  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <h2 className={ui.heading}>{title}</h2>
        {children}
      </div>
      <div className={ui.grid}>
        {best.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default SectionCards;
