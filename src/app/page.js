import BookCard from "@/components/BookCard/BookCard";
import { artsBooks } from "@/data/books/artsBooks";
import { fictionBooks } from "@/data/books/fictionBooks";
import { nonFictionBooks } from "@/data/books/nonFictionBooks";
import styles from "./page.module.css";

const categories = [
  {
    id: "ficcao",
    title: "Ficção",
    books: fictionBooks,
  },
  {
    id: "nao-ficcao",
    title: "Não ficção",
    books: nonFictionBooks,
  },
  {
    id: "artes",
    title: "Artes",
    books: artsBooks,
  },
];

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Acervo pessoal</p>

          <h1>Sebo do Caio</h1>

          <div className={styles.introduction}>
            <p>
              Estou colocando à venda uma parte dos livros da minha estante.
              Tem ficção, não ficção e títulos sobre cinema, teatro e outras
              artes.
            </p>

            <p>
              O estado de conservação e outras observações estarão indicados
              em cada livro. Para reservar algum título, basta entrar em
              contato comigo.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.catalog}>
        <div className={styles.container}>
          {categories.map(({ id, title, books }) => (
            <section
              className={styles.category}
              aria-labelledby={`category-${id}`}
              key={id}
            >
              <div className={styles.categoryHeader}>
                <h2 id={`category-${id}`}>{title}</h2>
              </div>

              <div className={styles.bookList}>
                {books.map((book) => (
                  <BookCard book={book} key={book.id} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.contactContent}>
            <h2>Gostou de algum livro?</h2>
            <p>Entre em contato comigo para reservar e combinar a entrega.</p>
          </div>
        </div>
      </section>
    </main>
  );
}