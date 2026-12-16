const Author = require('./Author');
const Book = require('./Book');

// Связь 1:N: Author hasMany Book, Book belongsTo Author
Author.hasMany(Book, {
  foreignKey: 'authorId',
  as: 'books',
});

Book.belongsTo(Author, {
  foreignKey: 'authorId',
  as: 'author',
});

module.exports = { Author, Book };