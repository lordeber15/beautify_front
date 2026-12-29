import styles from "./AdminPage.module.css";

//* Marco común de las pantallas del panel: título y acción principal
export default function AdminPage({ title, action, children }) {
  return (
    <main className={styles.page}>
      <div className={styles.head}>
        <h1>{title}</h1>
        {action}
      </div>
      {children}
    </main>
  );
}
