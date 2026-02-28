import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Book } from '../types';
import { getBookById } from '../utils/graphql';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import './BookDetails.css';

const BookDetails: React.FC = () => {
  const { bookId } = useParams<{ bookId: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (bookId) {
      fetchBook(bookId);
    }
  }, [bookId]);

  const fetchBook = async (id: string) => {
    try {
      setLoading(true);
      setError('');
      const data = await getBookById(id);
      if (!data) {
        setError('Book not found');
      } else {
        setBook(data);
      }
    } catch (err) {
      setError('Failed to fetch book details. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-details-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {loading && <Loading />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && book && (
        <div className="book-details-card">
          <div className="book-header">
            <h1>{book.title}</h1>
            <div className="book-meta">
              <span className="book-rating-large">⭐ {book.rating.toFixed(1)}</span>
              <span className="book-price-large">${book.price.toFixed(2)}</span>
            </div>
          </div>

          <div className="book-sections">
            <section className="book-section">
              <h2>📖 Description</h2>
              <p>{book.description}</p>
            </section>

            <section className="book-section">
              <h2>✍️ Review</h2>
              <div className="review-content">
                <p className="review-text">{book.review}</p>
              </div>
            </section>

            <section className="book-section">
              <h2>💰 Purchase Information</h2>
              <div className="purchase-info">
                <div className="info-item">
                  <span className="info-label">Price:</span>
                  <span className="info-value price-highlight">${book.price.toFixed(2)}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Rating:</span>
                  <span className="info-value">⭐ {book.rating.toFixed(1)} / 5.0</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Book ID:</span>
                  <span className="info-value">{book.id}</span>
                </div>
              </div>
              <button className="buy-button">Add to Cart</button>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetails;
