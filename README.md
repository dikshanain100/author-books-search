# Author Books Search Application

A single page application built with React and Node.js that displays the number of books written by an author. The application uses GraphQL for querying data.

## Features

- Search for authors by name
- Display the number of books written by the author
- List all books by the searched author
- Responsive design with modern UI
- GraphQL API for efficient data fetching

## Project Structure

```
.
├── backend/
│   ├── server.js          # GraphQL server
│   ├── data.json          # Authors and books data
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── App.js         # Main React component (functional)
│   │   ├── App.css        # Styles
│   │   └── index.js       # React entry point
│   └── package.json       # Frontend dependencies
└── README.md
```

## Installation & Setup

### Quick Start (Recommended - Single Terminal)

1. Install all dependencies (run this once):
```bash
npm run install-all
```

2. Start both backend and frontend together:
```bash
npm start
```

This single command will:
- ✅ Start the GraphQL backend server on `http://localhost:4000/graphql`
- ✅ Start the React frontend application on `http://localhost:3000`
- ✅ Display color-coded logs for both servers
- ✅ Automatically open the application in your browser

You'll see clear logs showing:
- 🚀 Backend server running at http://localhost:4000/graphql
- 🎨 Frontend application ready at http://localhost:3000

### Alternative: Manual Setup (Two Terminals)

If you prefer to run them separately:

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm start
```

## Usage

1. Enter an author's name in the input field
2. Click the "Search" button or press Enter
3. View the number of books and the complete list of books written by the author

## Available Authors

The following authors are available in the database:
- J.K. Rowling
- George R.R. Martin
- J.R.R. Tolkien
- Agatha Christie
- Stephen King

## GraphQL Schema

The application uses the following GraphQL schema:

```graphql
type Author {
  id: ID!
  name: String!
  books: [String!]!
  bookCount: Int!
}

type Query {
  searchAuthor(name: String!): Author
  getAllAuthors: [Author!]!
}
```

## Technologies Used

- **Frontend**: React (Functional Components), CSS3
- **Backend**: Node.js, Express, GraphQL
- **Data Storage**: JSON file

## GraphQL Endpoint

You can test the GraphQL API using GraphiQL interface at:
`http://localhost:4000/graphql`

Example query:
```graphql
query {
  searchAuthor(name: "J.K. Rowling") {
    id
    name
    books
    bookCount
  }
}
```
