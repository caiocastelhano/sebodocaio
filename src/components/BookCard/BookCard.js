import Image from "next/image";
import styles from "./BookCard.module.css";

function formatPrice(price) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);
}

export default function BookCard({ book }) {
  return (
    <article
      className={`${styles.card} ${
        !book.available ? styles.unavailable : ""
      }`}
    >
      <div className={styles.imageWrapper}>
        {book.image ? (
          <Image
            className={styles.cover}
            src={book.image}
            alt={`Capa do livro ${book.title}`}
            fill
            sizes="(max-width: 700px) 70vw, 240px"
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span>Foto do livro</span>
          </div>
        )}

        {!book.available && (
          <span className={styles.status}>Vendido</span>
        )}
      </div>

      <div className={styles.content}>
        <h3>{book.title}</h3>
        {book.author && (
            <p className={styles.author}>{book.author}</p>
          )}

          {typeof book.price === "number" && (
            <p className={styles.price}>{formatPrice(book.price)}</p>
          )}

          {book.notes && (
            <p className={styles.notes}>{book.notes}</p>
          )}
      </div>
    </article>
  );
}