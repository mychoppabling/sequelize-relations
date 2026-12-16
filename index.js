const sequelize = require('./db');
const { Author, Book } = require('./models');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Соединение с БД установлено');

    await sequelize.sync({ force: true });
    console.log('Таблицы authors и books созданы');

    // Создаём автора
    const author = await Author.create({
      name: 'Джордж Оруэлл',
      country: 'Великобритания',
    });

    // Специальный метод экземпляра: createBook (createX)
    const book1 = await author.createBook({
      title: '1984',
      year: 1949,
      genre: 'Антиутопия',
    });
    const book2 = await author.createBook({
      title: 'Скотный двор',
      year: 1945,
      genre: 'Сатира',
    });

    console.log(`Автор: ${author.name}, страна: ${author.country}`);
    console.log(`Добавлены книги: ${book1.title}, ${book2.title}`);

    // Специальный метод экземпляра: countBooks (countX)
    const count = await author.countBooks();
    console.log(`Количество книг у автора: ${count}`);

    // Жадная загрузка с include
    console.log('\n=== Автор с книгами (include) ===');
    const authorWithBooks = await Author.findByPk(author.id, {
      include: [{ model: Book, as: 'books' }],
    });
    console.log(`${authorWithBooks.name}:`);
    authorWithBooks.books.forEach((b) => {
      console.log(`  - ${b.title} (${b.year}), ${b.genre}`);
    });

    // Обратный include: книги с автором
    console.log('\n=== Книги с автором (include) ===');
    const booksWithAuthor = await Book.findAll({
      include: [{ model: Author, as: 'author' }],
    });
    booksWithAuthor.forEach((b) => {
      console.log(`${b.title} — ${b.author.name} (${b.author.country})`);
    });
  } catch (err) {
    console.error('Ошибка:', err);
  } finally {
    await sequelize.close();
  }
}

main();