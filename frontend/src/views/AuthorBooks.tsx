import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Author } from '../types';
import { getAuthorById } from '../utils/graphql';
import BookCard from '../components/BookCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './AuthorBooks.css';

const AuthorBooks: React.FC = () => {
  const { authorId } = useParams<{ authorId: string }>();
  const navigate = useNavigate();
  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (authorId) {
      fetchAuthor(authorId);
    }
  }, [authorId]);

  const fetchAuthor = async (id: string) => {
    try {
      setLoading(true);
      setError('');
      const data = await getAuthorById(id);
      if (!data) {
        setError('Author not found');
      } else {
        setAuthor(data);
      }
    } catch (err) {
      setError('Failed to fetch author details. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="author-books-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Authors
      </button>

      {loading && <Loading />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && author && (
        <>
          <header className="author-books-header">
            <div className="author-info">
              <h1>{author.name}</h1>
              <span className="author-id-badge">ID: {author.id}</span>
            </div>
            <p className="author-bio-detail">{author.bio}</p>
            <div className="books-count-badge">
              {author.bookCount} {author.bookCount === 1 ? 'Book' : 'Books'}
            </div>
          </header>

          <div className="books-grid">
            {author.books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AuthorBooks;
