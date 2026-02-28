import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Book } from '../types';
import './BookCard.css';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/book/${book.id}`);
  };

  return (
    <div className="book-card" onClick={handleClick}>
      <div className="book-card-content">
        <h4>{book.title}</h4>
        <p className="book-description">{book.description.substring(0, 120)}...</p>
        <div className="book-card-footer">
          <div className="book-rating">
            ⭐ {book.rating.toFixed(1)}
          </div>
          <div className="book-price">
            ${book.price.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
