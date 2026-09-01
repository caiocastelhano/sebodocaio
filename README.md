# Sebo do Caio

Site para divulgação e venda de livros da minha coleção pessoal.

O acervo reúne obras de ficção, não ficção, artes, literatura, filosofia e humanidades. Cada livro apresenta título, autoria, preço, estado de conservação e disponibilidade.

## Categorias

| Categoria | Conteúdo |
|---|---|
| Ficção | Romances, contos, novelas e outras narrativas ficcionais |
| Não ficção | Biografias, memórias, reportagens, ensaios e jornalismo literário |
| Artes e literatura | Poesia, cinema, teatro, música, artes visuais e crítica cultural |
| Pensamento e humanidades | Filosofia, teoria, ciências humanas e outros livros de estudo |

## Tecnologias

- Next.js
- React
- JavaScript
- CSS Modules
- `next/image`
- `next/font`

O projeto utiliza CSS puro, sem frameworks de estilização ou bibliotecas de componentes.

## Funcionalidades

- Organização dos livros por categoria
- Cards com foto, título, autor, preço e observações
- Indicação de disponibilidade
- Carrosséis horizontais com CSS Scroll Snap
- Layout responsivo
- Otimização de imagens com Next.js
- Fontes Space Grotesk e Inter
- Identidade visual em tons de verde

## Como executar o projeto

Clone o repositório:

```bash
git clone git@github.com:caiocastelhano/sebodocaio.git
```

Entre na pasta:

```bash
cd sebodocaio
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura principal

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.js
│   ├── page.js
│   └── page.module.css
├── components/
│   └── BookCard/
│       ├── BookCard.js
│       └── BookCard.module.css
└── data/
    └── books/
        ├── artsAndLiteratureBooks.js
        ├── fictionBooks.js
        ├── humanitiesBooks.js
        └── nonFictionBooks.js

public/
└── images/
```

## Como cadastrar um livro

Adicione o livro ao arquivo correspondente à sua categoria:

```js
{
  id: 2,
  title: "Nome do livro",
  author: "Nome do autor",
  price: 35,
  notes: "Bom estado de conservação.",
  image: "/images/books/nome-da-imagem.jpg",
  available: true,
}
```

As imagens devem ser colocadas dentro da pasta `public/images`.

Para marcar um livro como vendido, altere:

```js
available: false
```

## Scripts

```bash
npm run dev
```

Inicia o ambiente de desenvolvimento.

```bash
npm run lint
```

Analisa o código com ESLint.

```bash
npm run build
```

Gera e valida a versão de produção.

```bash
npm run start
```

Executa localmente a versão de produção.

## Status

Projeto em desenvolvimento. A estrutura, a identidade visual e as categorias estão definidas. Os textos finais, as fotografias e o acervo serão adicionados nas próximas etapas.

## Autor

Desenvolvido por [Caio Castelhano](https://caiocastelhano.com.br).