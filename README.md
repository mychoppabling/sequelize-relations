# Sequelize Relations

Практическая работа №1.2 — связи таблиц в Sequelize.

## Предметная область
Связь **Author — Book** (1:N).
- **Author**: name (строка, обязательное), country (строка)
- **Book**: title (строка, обязательное), year (целое), genre (строка)

## Связь
- `Author.hasMany(Book, { foreignKey: 'authorId', as: 'books' })`
- `Book.belongsTo(Author, { foreignKey: 'authorId', as: 'author' })`

Внешний ключ `authorId` создаётся в таблице `books`.

## Запуск
```bash
npm install
node index.js