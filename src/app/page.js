import BookCard from "@/components/BookCard/BookCard";
import { cinemaBooks } from "@/data/books/cinemaBooks";
import { artsAndLiteratureBooks } from "@/data/books/artsAndLiteratureBooks";
import { fictionBooks } from "@/data/books/fictionBooks";
import { humanitiesBooks } from "@/data/books/humanitiesBooks";
import { nonFictionBooks } from "@/data/books/nonFictionBooks";
import { dvds } from "@/data/books/dvds";
import styles from "./page.module.css";
import Image from "next/image";

const categories = [
  {
    id: "cinema",
    title: "Cinema",
    description:
      "História, teoria, crítica, direção, roteiro e outros livros sobre cinema.",
    books: cinemaBooks,
  },
  {
    id: "artes-literatura",
    title: "Artes e literatura",
    description:
      "Teatro, poesia, música, artes visuais e crítica cultural.",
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
      "Memórias, biografias, ensaios, crônicas e reportagens.",
    books: nonFictionBooks,
  },
  {
    id: "pensamento-humanidades",
    title: "Pensamento e humanidades",
    description:
      "Filosofia, teoria, pensamento social e estudos sobre história, cultura e literatura.",
    books: humanitiesBooks,
  },
  {
    id: "dvds",
    title: "DVDs",
    description:
      "Filmes, séries e coleções em DVD.",
    books: dvds,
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
                Esses livros passaram algum tempo nas minhas estantes e agora estão prontos para continuar circulando. Tem ficção, não ficção e muito cinema, teatro, música, filosofia, arte e outras cositas más...
              </p>

              <p>
                Todos estão em bom ou ótimo estado de conservação. Grifos, marcas ou qualquer outra particularidade aparecem nas observações. Gostou de algum? Fala comigo. Em São Paulo, combinamos a entrega em uma estação de metrô. Outros lugares, o frete fica por conta de quem comprar.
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
                {books
                  .filter((book) => book.available)
                  .map((book) => (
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

            <p>
              Me mande um e-mail com o nome do título. Eu confirmo a disponibilidade
              e combinamos a entrega em São Paulo ou o envio para outras cidades.
            </p>

            <a
              className={styles.contactButton}
              href="mailto:castelhanoc@gmail.com?subject=Interesse%20em%20um%20livro%20do%20Sebo%20do%20Caio&body=Oi%2C%20Caio!%0A%0ATenho%20interesse%20no%20livro%3A%20"
            >
              Enviar e-mail
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}