import styles from "./BarList.module.css";

//* Barras horizontales de un solo color con el valor a la derecha.
//* items = [{ name, value, text }]
export default function BarList({ title, items, max, empty }) {
  const top = max || Math.max(1, ...items.map(({ value }) => value));
  return (
    <section className={styles.chart}>
      <h2>{title}</h2>
      {items.length === 0 && <p>{empty}</p>}
      <table>
        <tbody>
          {items.map(({ name, value, text }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td className={styles.track}>
                <span style={{ width: `${(value / top) * 100}%` }} />
              </td>
              <td className={styles.value}>{text ?? value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
