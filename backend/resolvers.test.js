const { createResolvers } = require('./resolvers');

const mockData = {
  authors: [
    {
      id: '1',
      name: 'J.K. Rowling',
      bio: 'British author best known for Harry Potter',
      books: [
        { id: 'b1', title: 'Harry Potter', description: 'A wizard story', review: 'Magical', rating: 4.8, price: 15.99 },
        { id: 'b2', title: 'Fantastic Beasts', description: 'Magical creatures', review: 'Wonderful', rating: 4.5, price: 12.99 }
      ]
    },
    {
      id: '2',
      name: 'George Martin',
      bio: 'American author of epic fantasy',
      books: [
        { id: 'b3', title: 'Game of Thrones', description: 'Medieval fantasy', review: 'Epic', rating: 4.9, price: 18.99 }
      ]
    }
  ]
};

describe('getAllAuthors', () => {
  it('returns all authors', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getAllAuthors();
    expect(result).toHaveLength(2);
  });

  it('includes bookCount on each author', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getAllAuthors();
    expect(result[0].bookCount).toBe(2);
    expect(result[1].bookCount).toBe(1);
  });

  it('returns empty array when no authors exist', () => {
    const resolvers = createResolvers({ authors: [] });
    const result = resolvers.getAllAuthors();
    expect(result).toEqual([]);
  });
});

describe('getAuthorById', () => {
  it('returns the matching author with bookCount', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getAuthorById({ id: '1' });
    expect(result.name).toBe('J.K. Rowling');
    expect(result.bookCount).toBe(2);
  });

  it('returns null for an unknown id', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getAuthorById({ id: 'unknown' });
    expect(result).toBeNull();
  });
});

describe('searchAuthor', () => {
  it('finds an author by exact name', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.searchAuthor({ name: 'George Martin' });
    expect(result.id).toBe('2');
  });

  it('is case-insensitive', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.searchAuthor({ name: 'j.k. rowling' });
    expect(result.id).toBe('1');
  });

  it('returns null when no author matches', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.searchAuthor({ name: 'Unknown Author' });
    expect(result).toBeNull();
  });
});

describe('getBookById', () => {
  it('finds a book that belongs to the first author', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getBookById({ bookId: 'b1' });
    expect(result.title).toBe('Harry Potter');
  });

  it('finds a book that belongs to a different author', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getBookById({ bookId: 'b3' });
    expect(result.title).toBe('Game of Thrones');
  });

  it('returns null for an unknown book id', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getBookById({ bookId: 'unknown' });
    expect(result).toBeNull();
  });
});

describe('getBooksByAuthor', () => {
  it('returns all books for an author', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getBooksByAuthor({ authorId: '1' });
    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Harry Potter');
    expect(result[1].title).toBe('Fantastic Beasts');
  });

  it('returns empty array for an unknown author', () => {
    const resolvers = createResolvers(mockData);
    const result = resolvers.getBooksByAuthor({ authorId: 'unknown' });
    expect(result).toEqual([]);
  });
});
