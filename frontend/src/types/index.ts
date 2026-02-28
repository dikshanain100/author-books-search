export interface Book {
  id: string;
  title: string;
  description: string;
  review: string;
  rating: number;
  price: number;
}

export interface Author {
  id: string;
  name: string;
  bio: string;
  books: Book[];
  bookCount: number;
}
