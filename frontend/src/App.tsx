import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthorsList from './views/AuthorsList';
import AuthorBooks from './views/AuthorBooks';
import BookDetails from './views/BookDetails';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<AuthorsList />} />
          <Route path="/author/:authorId" element={<AuthorBooks />} />
          <Route path="/book/:bookId" element={<BookDetails />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
