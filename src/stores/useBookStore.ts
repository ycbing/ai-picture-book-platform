import { create } from "zustand";
import type { PictureBook, BookPage, BookStyle } from "@/types";

interface BookState {
  // 当前编辑的绘本
  currentBook: PictureBook | null;
  setCurrentBook: (book: PictureBook | null) => void;

  // 绘本列表
  books: PictureBook[];
  addBook: (book: PictureBook) => void;
  updateBook: (id: string, updates: Partial<PictureBook>) => void;
  deleteBook: (id: string) => void;

  // 页面操作
  addPage: (page: BookPage) => void;
  updatePage: (pageId: string, updates: Partial<BookPage>) => void;
  deletePage: (pageId: string) => void;

  // 样式设置
  updateStyle: (style: Partial<BookStyle>) => void;
}

export const useBookStore = create<BookState>((set) => ({
  currentBook: null,
  setCurrentBook: (book) => set({ currentBook: book }),

  books: [],
  addBook: (book) => set((state) => ({ books: [...state.books, book] })),
  updateBook: (id, updates) =>
    set((state) => ({
      books: state.books.map((book) =>
        book.id === id ? { ...book, ...updates } : book
      ),
    })),
  deleteBook: (id) =>
    set((state) => ({
      books: state.books.filter((book) => book.id !== id),
    })),

  addPage: (page) =>
    set((state) => {
      if (!state.currentBook) return state;
      return {
        currentBook: {
          ...state.currentBook,
          pages: [...state.currentBook.pages, page],
        },
      };
    }),

  updatePage: (pageId, updates) =>
    set((state) => {
      if (!state.currentBook) return state;
      return {
        currentBook: {
          ...state.currentBook,
          pages: state.currentBook.pages.map((page) =>
            page.id === pageId ? { ...page, ...updates } : page
          ),
        },
      };
    }),

  deletePage: (pageId) =>
    set((state) => {
      if (!state.currentBook) return state;
      return {
        currentBook: {
          ...state.currentBook,
          pages: state.currentBook.pages.filter((page) => page.id !== pageId),
        },
      };
    }),

  updateStyle: (style) =>
    set((state) => {
      if (!state.currentBook) return state;
      return {
        currentBook: {
          ...state.currentBook,
          style: { ...state.currentBook.style, ...style },
        },
      };
    }),
}));
