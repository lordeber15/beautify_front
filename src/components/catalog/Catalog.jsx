import { useSearchParams } from "react-router-dom";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Card from "../card/Card";
import { GROUPS, categoryLabel, productGroup } from "../../utils/muestrario";
import { cleanText } from "../../utils/format";
import styles from "./Catalog.module.css";
import ui from "../../styles/ui.module.css";

const PER_PAGE = 12;
const finalPrice = ({ price, discount }) => price - discount;
const ORDERS = {
  "": ["Destacados", null],
  valorados: ["Mejor valorados", (a, b) => b.rate - a.rate],
  menor: ["Menor precio", (a, b) => finalPrice(a) - finalPrice(b)],
  mayor: ["Mayor precio", (a, b) => finalPrice(b) - finalPrice(a)],
};
const normalize = (text) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

//* Productos con categorías, búsqueda, orden y páginas. Los filtros van en la URL
//* para no perderlos al volver de una ficha
export default function Catalog({ products, onRemove }) {
  const [params, setParams] = useSearchParams();
  const group = params.get("categoria") || "Todo";
  const search = params.get("buscar") || "";
  const order = params.get("orden") || "";

  const change = (name, value) =>
    setParams(
      (prev) => {
        value ? prev.set(name, value) : prev.delete(name);
        if (name !== "pagina") prev.delete("pagina");
        return prev;
      },
      { replace: name !== "pagina" }
    );

  const groups = GROUPS.filter((name) =>
    products.some((product) => productGroup(product) === name)
  );
  const found = products.filter(
    (product) =>
      (group === "Todo" || productGroup(product) === group) &&
      normalize(
        `${cleanText(product.name)} ${categoryLabel(product.category)}`
      ).includes(normalize(search.trim()))
  );
  const compare = ORDERS[order]?.[1];
  if (compare) found.sort(compare);

  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(params.get("pagina")) || 1));
  const goTo = (number) => {
    change("pagina", number > 1 ? String(number) : "");
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <div className={styles.filters}>
        <div role="group" aria-label="Categoría" className={styles.groups}>
          {["Todo", ...groups].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === group}
              onClick={() => change("categoria", name === "Todo" ? "" : name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className={styles.controls}>
          <label className={ui.label}>
            Buscar
            <input
              type="search"
              className={ui.field}
              value={search}
              placeholder="Nombre del producto"
              onChange={(e) => change("buscar", e.target.value)}
            />
          </label>
          <label className={ui.label}>
            Ordenar
            <select
              className={ui.field}
              value={order}
              onChange={(e) => change("orden", e.target.value)}
            >
              {Object.entries(ORDERS).map(([value, [text]]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <p role="status" className={styles.total}>
        {found.length === 1 ? "1 producto" : `${found.length} productos`}
      </p>
      {found.length ? (
        <div className={ui.grid}>
          {found.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((product) => (
            <Card key={product.id} product={product} onRemove={onRemove} />
          ))}
        </div>
      ) : (
        <p className={styles.none}>
          No encontramos ese producto. Prueba con otro nombre o cambia de
          categoría.
        </p>
      )}
      {pages > 1 && (
        <nav aria-label="Páginas de productos" className={styles.pages}>
          <button
            type="button"
            aria-label="Página anterior"
            disabled={page === 1}
            onClick={() => goTo(page - 1)}
          >
            <ChevronLeftIcon />
          </button>
          {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              aria-label={`Página ${number}`}
              aria-current={number === page ? "page" : undefined}
              onClick={() => goTo(number)}
            >
              {number}
            </button>
          ))}
          <button
            type="button"
            aria-label="Página siguiente"
            disabled={page === pages}
            onClick={() => goTo(page + 1)}
          >
            <ChevronRightIcon />
          </button>
        </nav>
      )}
    </>
  );
}
