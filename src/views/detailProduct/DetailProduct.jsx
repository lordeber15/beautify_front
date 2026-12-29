import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import styles from "./DetailProduct.module.css";
import ui from "../../styles/ui.module.css";
import Loader from "../../components/loader/Loader";
import NotFound from "../../components/notFound/NotFound";
import Notice from "../../components/notice/Notice";
import Reviews from "../../components/reviews/Reviews";
import SectionCards from "../../components/sectionCards/SectionCards";
import Stepper from "../../components/stepper/Stepper";
import ImageComponent from "../../components/imageComponent/ImageComponent";
import productDefault from "../../assets/images/camera-icon.png";
import { getProductById } from "../../request/product";
import {
  createFavorite,
  deleteFavorite,
  getFavorites,
} from "../../request/favorites";
import { showError } from "../../redux/actions";
import { cleanText, formatMoney } from "../../utils/format";
import { colorById, productGroup } from "../../utils/muestrario";
import { getStoredCart, store } from "../../utils/storage";

const MORE = {
  Labios: "Más para labios",
  Ojos: "Más para ojos",
  Rostro: "Más para el rostro",
  Uñas: "Más para uñas",
  Otros: "También te puede gustar",
};

function DetailProduct({ handleLoginClick }) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.userData);
  const allProducts = useSelector((state) => state.allProducts);
  const [product, setProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    let current = true;
    setProduct(null);
    setNotFound(false);
    setQuantity(1);
    getProductById(id).then((res) => {
      if (!current) return;
      res?.data?.id ? setProduct(res.data) : setNotFound(true);
    });
    return () => {
      current = false;
    };
  }, [id]);

  useEffect(() => {
    if (!userData.id) return setIsFavorite(false);
    let current = true;
    getFavorites(userData.id).then((res) => {
      if (current)
        setIsFavorite(!!res?.data?.some((favorite) => favorite.id === Number(id)));
    });
    return () => {
      current = false;
    };
  }, [id, userData.id]);

  if (notFound) return <NotFound />;
  if (!product)
    return (
      <main>
        <Loader />
      </main>
    );

  const { image, description, price, stock, rate, discount, comments } = product;
  const name = cleanText(product.name);
  const finalPrice = price - discount;
  const group = productGroup(product);

  const handleAddToCart = () => {
    if (!userData.id) return handleLoginClick();
    const cart = getStoredCart();
    const inCart = cart.find((item) => item.id === product.id);
    // no se puede llevar más que lo disponible
    if ((inCart?.quantity || 0) + quantity > stock) {
      if (inCart) inCart.quantity = stock;
      dispatch(
        showError({
          tittle: "No hay más unidades",
          message: `Ya tienes en el carrito las ${stock} unidades disponibles.`,
        })
      );
    } else {
      if (inCart) inCart.quantity += quantity;
      else
        cart.push({
          description,
          discount,
          id: product.id,
          image,
          name: product.name,
          price,
          quantity,
          state: product.state,
          stock,
        });
      setNotice({ text: "Agregado al carrito.", cart: true });
    }
    store("cart", cart);
  };

  const handleFavorite = async () => {
    if (!userData.id) return handleLoginClick();
    if (isFavorite) {
      await deleteFavorite(userData.id, id);
      setNotice({ text: "Quitado de tus favoritos." });
    } else if (await createFavorite(userData.id, id)) {
      setNotice({ text: "Guardado en tus favoritos." });
    } else {
      return dispatch(
        showError({
          tittle: "No pudimos guardar el favorito",
          message: "Vuelve a intentarlo en un momento.",
        })
      );
    }
    setIsFavorite(!isFavorite);
  };

  return (
    <main>
      <section style={{ background: colorById(product.id) }}>
        <div className={styles.product}>
          <div className={styles.arch}>
            <ImageComponent src={image} alt={name} notFoundSrc={productDefault} />
          </div>
          <div className={styles.info}>
            <h1>{name}</h1>
            <p className={styles.price}>
              {formatMoney(finalPrice)}{" "}
              {discount > 0 && <s>{formatMoney(price)}</s>}
            </p>
            <p className={ui.lead}>{cleanText(description)}</p>
            <p className={styles.stock}>
              {stock > 0
                ? stock === 1
                  ? "Queda 1 unidad"
                  : `${stock} unidades disponibles`
                : "Sin unidades por ahora"}
            </p>
            <div className={styles.buy}>
              {stock > 0 && (
                <Stepper value={quantity} max={stock} onChange={setQuantity} />
              )}
              <button
                type="button"
                className={ui.button}
                disabled={!stock}
                onClick={handleAddToCart}
              >
                {stock > 0
                  ? `Agregar al carrito, ${formatMoney(finalPrice * quantity)}`
                  : "Agotado"}
              </button>
              <button
                type="button"
                className={ui.round}
                aria-label="Guardar en favoritos"
                aria-pressed={isFavorite}
                onClick={handleFavorite}
              >
                {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              </button>
            </div>
          </div>
        </div>
      </section>
      <SectionCards
        title={MORE[group]}
        products={allProducts.filter(
          (other) => other.id !== product.id && productGroup(other) === group
        )}
      />
      <Reviews comments={comments} rate={rate} />
      <Notice message={notice?.text} onClose={() => setNotice(null)}>
        {notice?.cart && <Link to="/cart">Ver carrito</Link>}
      </Notice>
    </main>
  );
}

export default DetailProduct;
