import { BookPackage } from '../types/book';
import { DEEP_UTOPIA_BOOK } from './deepUtopia';
import { MYTH_OF_SISYPHUS_BOOK } from './myth-of-sisyphus';
import { RIEMANN_HYPOTHESIS_BOOK } from './riemann-hypothesis';

/**
 * Central registry of all interactive books available in this app.
 * Add your newly created `BookPackage` to `BOOKS` to make it selectable in the UI.
 */
export const BOOKS: BookPackage[] = [
  RIEMANN_HYPOTHESIS_BOOK,
  MYTH_OF_SISYPHUS_BOOK,
  DEEP_UTOPIA_BOOK,
];

export const DEFAULT_BOOK_ID = BOOKS[0].id;

export function getBookById(bookId: string): BookPackage {
  return BOOKS.find((b) => b.id === bookId) ?? BOOKS[0];
}
