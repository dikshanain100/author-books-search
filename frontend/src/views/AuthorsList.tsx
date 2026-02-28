import React, { useState, useEffect } from 'react';
import { Author } from '../types';
import { getAllAuthors } from '../utils/graphql';
import AuthorCard from '../components/AuthorCard';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './AuthorsList.css';

const AuthorsList: React.FC = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllAuthors();
      setAuthors(data);
    } catch (err) {
      setError('Failed to fetch authors. Please ensure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="authors-list-container">
      <header className="authors-list-header">
        <h1>📚 Authors Library</h1>
        <p className="subtitle">Explore our collection of renowned authors and their literary works</p>
      </header>

      {loading && <Loading />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && authors.length === 0 && (
        <div className="no-authors">
          <p>No authors found.</p>
        </div>
      )}

      {!loading && !error && authors.length > 0 && (
        <div className="authors-grid">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AuthorsList;
