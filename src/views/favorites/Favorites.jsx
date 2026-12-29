import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Catalog from "../../components/catalog/Catalog";
import Loader from "../../components/loader/Loader";
import { showError } from "../../redux/actions";
import { deleteFavorite, getFavorites } from "../../request/favorites";
import ui from "../../styles/ui.module.css";

function Favorites() {
  const dispatch = useDispatch();
  const clientId = useSelector((state) => state.userData.id);
  const [favorites, setFavorites] = useState(null);

  useEffect(() => {
    if (!clientId) return;
    getFavorites(clientId).then((res) => {
      setFavorites(res?.data || []);
      if (!res)
        dispatch(
          showError({
            tittle: "No pudimos cargar tus favoritos",
            message: "Revisa tu conexión y vuelve a intentarlo.",
          })
        );
    });
  }, [clientId, dispatch]);

  const handleRemove = async (id) => {
    await deleteFavorite(clientId, id);
    setFavorites((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <main className={ui.page}>
      <h1 className={ui.title}>Tus favoritos</h1>
      {!favorites && <Loader />}
      {favorites?.length === 0 && (
        <div className={ui.status} style={{ padding: "32px 0" }}>
          <p className={ui.lead}>
            Todavía no guardaste nada. Toca el corazón de un producto para
            encontrarlo aquí.
          </p>
          <Link to="/products" className={ui.button}>
            Ver productos
          </Link>
        </div>
      )}
      {favorites?.length > 0 && (
        <Catalog products={favorites} onRemove={handleRemove} />
      )}
    </main>
  );
}

export default Favorites;
