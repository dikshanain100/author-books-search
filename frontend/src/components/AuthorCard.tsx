import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Author } from '../types';
import './AuthorCard.css';

interface AuthorCardProps {
  author: Author;
}

const AuthorCard: React.FC<AuthorCardProps> = ({ author }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/author/${author.id}`);
  };

  return (
    <div className="author-card" onClick={handleClick}>
      <div className="author-card-header">
        <h3>{author.name}</h3>
        <span className="author-id">ID: {author.id}</span>
      </div>
      <p className="author-bio">{author.bio}</p>
      <div className="author-card-footer">
        <span className="book-count">{author.bookCount} {author.bookCount === 1 ? 'Book' : 'Books'}</span>
        <button className="view-books-btn">View Books →</button>
      </div>
    </div>
  );
};

export default AuthorCard;
