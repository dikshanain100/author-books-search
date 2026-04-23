import { graphqlRequest, getAllAuthors, getAuthorById, getBookById, getBooksByAuthor } from './graphql';

const mockFetch = jest.fn();
global.fetch = mockFetch;

function mockSuccess(data: unknown) {
  mockFetch.mockResolvedValueOnce({
    json: () => Promise.resolve({ data })
  });
}

function mockGraphQLError(message: string) {
  mockFetch.mockResolvedValueOnce({
    json: () => Promise.resolve({ errors: [{ message }] })
  });
}

beforeEach(() => {
  mockFetch.mockClear();
});

describe('graphqlRequest', () => {
  it('returns data on a successful response', async () => {
    mockSuccess({ hello: 'world' });
    const result = await graphqlRequest('{ hello }');
    expect(result).toEqual({ hello: 'world' });
  });

  it('throws when the response contains GraphQL errors', async () => {
    mockGraphQLError('Not found');
    await expect(graphqlRequest('{ hello }')).rejects.toThrow('Not found');
  });

  it('sends a POST request with the correct headers', async () => {
    mockSuccess({});
    await graphqlRequest('{ hello }');
    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:4000/graphql',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
    );
  });

  it('includes variables in the request body when provided', async () => {
    mockSuccess({});
    await graphqlRequest('{ hello }', { id: '1' });
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.variables).toEqual({ id: '1' });
  });
});

describe('getAllAuthors', () => {
  it('returns the list of authors', async () => {
    const authors = [{ id: '1', name: 'J.K. Rowling', bio: 'British author', bookCount: 3 }];
    mockSuccess({ getAllAuthors: authors });
    const result = await getAllAuthors();
    expect(result).toEqual(authors);
  });
});

describe('getAuthorById', () => {
  it('returns the author matching the given id', async () => {
    const author = { id: '1', name: 'J.K. Rowling', bio: 'British author', books: [], bookCount: 3 };
    mockSuccess({ getAuthorById: author });
    const result = await getAuthorById('1');
    expect(result).toEqual(author);
  });
});

describe('getBookById', () => {
  it('returns the book matching the given id', async () => {
    const book = { id: 'b1', title: 'Harry Potter', description: 'A wizard story', review: 'Great', rating: 4.8, price: 15.99 };
    mockSuccess({ getBookById: book });
    const result = await getBookById('b1');
    expect(result).toEqual(book);
  });
});

describe('getBooksByAuthor', () => {
  it('returns all books for the given author', async () => {
    const books = [
      { id: 'b1', title: 'Harry Potter', description: 'Wizard', review: 'Great', rating: 4.8, price: 15.99 }
    ];
    mockSuccess({ getBooksByAuthor: books });
    const result = await getBooksByAuthor('1');
    expect(result).toEqual(books);
  });
});
