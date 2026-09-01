import styles from "./page.module.css";

const categories = ["Ficção", "Não ficção", "Artes"];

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
          {categories.map((category) => (
            <section className={styles.category} key={category}>
              <div className={styles.categoryHeader}>
                <h2>{category}</h2>
              </div>

              <div className={styles.placeholder}>
                Os livros desta categoria aparecerão aqui.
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