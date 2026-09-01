import BookCard from "@/components/BookCard/BookCard";
import { artsAndLiteratureBooks } from "@/data/books/artsAndLiteratureBooks";
import { fictionBooks } from "@/data/books/fictionBooks";
import { humanitiesBooks } from "@/data/books/humanitiesBooks";
import { nonFictionBooks } from "@/data/books/nonFictionBooks";
import styles from "./page.module.css";
import Image from "next/image";

const categories = [
  {
    id: "artes-literatura",
    title: "Artes e literatura",
    description:
      "Poesia, cinema, teatro, música, artes visuais e crítica cultural.",
    books: artsAndLiteratureBooks,
  },
  {
    id: "ficcao",
    title: "Ficção",
    description:
      "Romances, contos, novelas e outras narrativas ficcionais.",
    books: fictionBooks,
  },
  {
    id: "nao-ficcao",
    title: "Não ficção",
    description:
      "Biografias, memórias, reportagens, ensaios e jornalismo literário.",
    books: nonFictionBooks,
  },
  {
    id: "pensamento-humanidades",
    title: "Pensamento e humanidades",
    description:
      "Filosofia, teoria, ciências humanas e outros livros de estudo.",
    books: humanitiesBooks,
  },
];

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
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

          <div className={styles.heroImage}>
            <Image
              className={styles.heroPhoto}
              src="/images/caio.jpeg"
              alt="Caio Castelhano"
              fill
              priority
              sizes="200px"
            />
          </div>
        </div>
      </section>

      <section className={styles.catalog}>
        <div className={styles.container}>
          {categories.map(({ id, title, description, books }) => (
            <section
              className={styles.category}
              aria-labelledby={`category-${id}`}
              key={id}
            >
              <div className={styles.categoryHeader}>
                <h2 id={`category-${id}`}>{title}</h2>
                <p className={styles.categoryDescription}>{description}</p>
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