import { useSelector } from "react-redux";
import Catalog from "../../components/catalog/Catalog";
import Loader from "../../components/loader/Loader";
import ui from "../../styles/ui.module.css";

function Products() {
  const products = useSelector((state) => state.allProducts);
  return (
    <main className={ui.page}>
      <h1 className={ui.title}>Productos</h1>
      {products.length ? <Catalog products={products} /> : <Loader />}
    </main>
  );
}

export default Products;
