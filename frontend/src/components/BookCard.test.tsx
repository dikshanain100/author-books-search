import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BookCard from './BookCard';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate
}));

const baseBook = {
  id: 'b1',
  title: 'Harry Potter and the Philosopher\'s Stone',
  description: 'A young boy discovers he is a wizard and is invited to study at Hogwarts School of Witchcraft and Wizardry, beginning a journey into a magical world.',
  review: 'A timeless classic that defined a generation of readers.',
  rating: 4.8,
  price: 15.99
};

beforeEach(() => {
  mockNavigate.mockClear();
});

describe('BookCard', () => {
  it('renders the book title', () => {
    render(<BookCard book={baseBook} />);
    expect(screen.getByText("Harry Potter and the Philosopher's Stone")).toBeInTheDocument();
  });

  it('truncates the description to 120 characters followed by ellipsis', () => {
    render(<BookCard book={baseBook} />);
    const expected = baseBook.description.substring(0, 120) + '...';
    expect(screen.getByText(expected)).toBeInTheDocument();
  });

  it('does not show the full description when it exceeds 120 characters', () => {
    render(<BookCard book={baseBook} />);
    expect(screen.queryByText(baseBook.description)).not.toBeInTheDocument();
  });

  it('renders the rating formatted to 1 decimal place', () => {
    render(<BookCard book={baseBook} />);
    expect(screen.getByText(/4\.8/)).toBeInTheDocument();
  });

  it('renders the price formatted to 2 decimal places', () => {
    render(<BookCard book={baseBook} />);
    expect(screen.getByText(/15\.99/)).toBeInTheDocument();
  });

  it('navigates to the book page when clicked', () => {
    const { container } = render(<BookCard book={baseBook} />);
    fireEvent.click(container.firstChild!);
    expect(mockNavigate).toHaveBeenCalledWith('/book/b1');
  });
});
