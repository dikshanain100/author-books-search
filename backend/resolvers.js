function createResolvers(data) {
  return {
    getAllAuthors: () => {
      return data.authors.map(author => ({
        ...author,
        bookCount: author.books.length
      }));
    },

    getAuthorById: ({ id }) => {
      const author = data.authors.find(a => a.id === id);
      if (author) {
        return { ...author, bookCount: author.books.length };
      }
      return null;
    },

    searchAuthor: ({ name }) => {
      const author = data.authors.find(
        a => a.name.toLowerCase() === name.toLowerCase()
      );
      if (author) {
        return { ...author, bookCount: author.books.length };
      }
      return null;
    },

    getBookById: ({ bookId }) => {
      for (const author of data.authors) {
        const book = author.books.find(b => b.id === bookId);
        if (book) return book;
      }
      return null;
    },

    getBooksByAuthor: ({ authorId }) => {
      const author = data.authors.find(a => a.id === authorId);
      return author ? author.books : [];
    }
  };
}

module.exports = { createResolvers };
