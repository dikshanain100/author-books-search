const GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';

export const graphqlRequest = async (query: string, variables?: any) => {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables
    })
  });

  const result = await response.json();

  if (result.errors) {
    throw new Error(result.errors[0].message);
  }

  return result.data;
};

export const getAllAuthors = async () => {
  const query = `
    query {
      getAllAuthors {
        id
        name
        bio
        bookCount
      }
    }
  `;

  const data = await graphqlRequest(query);
  return data.getAllAuthors;
};

export const getBookById = async (bookId: string) => {
  const query = `
    query GetBook($bookId: ID!) {
      getBookById(bookId: $bookId) {
        id
        title
        description
        review
        rating
        price
      }
    }
  `;

  const data = await graphqlRequest(query, { bookId });
  return data.getBookById;
};

export const getBooksByAuthor = async (authorId: string) => {
  const query = `
    query GetBooksByAuthor($authorId: ID!) {
      getBooksByAuthor(authorId: $authorId) {
        id
        title
        description
        review
        rating
        price
      }
    }
  `;

  const data = await graphqlRequest(query, { authorId });
  return data.getBooksByAuthor;
};

export const getAuthorById = async (authorId: string) => {
  const query = `
    query GetAuthor($id: ID!) {
      getAuthorById(id: $id) {
        id
        name
        bio
        books {
          id
          title
          description
          review
          rating
          price
        }
        bookCount
      }
    }
  `;

  const data = await graphqlRequest(query, { id: authorId });
  return data.getAuthorById;
};
