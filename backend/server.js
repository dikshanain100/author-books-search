const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { createResolvers } = require('./resolvers');

// Read data from JSON file
const dataPath = path.join(__dirname, 'data.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// GraphQL Schema
const schema = buildSchema(`
  type Book {
    id: ID!
    title: String!
    description: String!
    review: String!
    rating: Float!
    price: Float!
  }

  type Author {
    id: ID!
    name: String!
    bio: String!
    books: [Book!]!
    bookCount: Int!
  }

  type Query {
    getAllAuthors: [Author!]!
    getAuthorById(id: ID!): Author
    searchAuthor(name: String!): Author
    getBookById(bookId: ID!): Book
    getBooksByAuthor(authorId: ID!): [Book!]!
  }
`);

// Root resolver
const root = createResolvers(data);

const app = express();

// Enable CORS
app.use(cors());

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true, // Enable GraphiQL interface for testing
}));

const PORT = 4000;
app.listen(PORT, () => {
  console.log('\n========================================');
  console.log('🚀 BACKEND SERVER IS UP AND RUNNING!');
  console.log('========================================');
  console.log(`📍 GraphQL API: http://localhost:${PORT}/graphql`);
  console.log(`🔧 GraphiQL Interface: http://localhost:${PORT}/graphql`);
  console.log(`⏰ Started at: ${new Date().toLocaleString()}`);
  console.log('========================================\n');
});
