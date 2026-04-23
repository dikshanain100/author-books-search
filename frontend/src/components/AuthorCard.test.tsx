import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AuthorCard from './AuthorCard';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate
}));

const baseAuthor = {
  id: '1',
  name: 'J.K. Rowling',
  bio: 'British author best known for the Harry Potter series',
  books: [],
  bookCount: 3
};

beforeEach(() => {
  mockNavigate.mockClear();
});

describe('AuthorCard', () => {
  it('renders the author name', () => {
    render(<AuthorCard author={baseAuthor} />);
    expect(screen.getByText('J.K. Rowling')).toBeInTheDocument();
  });

  it('renders the author bio', () => {
    render(<AuthorCard author={baseAuthor} />);
    expect(screen.getByText('British author best known for the Harry Potter series')).toBeInTheDocument();
  });

  it('renders the author id', () => {
    render(<AuthorCard author={baseAuthor} />);
    expect(screen.getByText('ID: 1')).toBeInTheDocument();
  });

  it('shows plural "Books" for count > 1', () => {
    render(<AuthorCard author={baseAuthor} />);
    expect(screen.getByText('3 Books')).toBeInTheDocument();
  });

  it('shows singular "Book" for count of 1', () => {
    render(<AuthorCard author={{ ...baseAuthor, bookCount: 1 }} />);
    expect(screen.getByText('1 Book')).toBeInTheDocument();
  });

  it('navigates to the author page when clicked', () => {
    const { container } = render(<AuthorCard author={baseAuthor} />);
    fireEvent.click(container.firstChild!);
    expect(mockNavigate).toHaveBeenCalledWith('/author/1');
  });
});
