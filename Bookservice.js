package com.example.library.service;

import com.example.library.dao.BookDao;
import com.example.library.model.Book;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BookService {
    private final BookDao bookDao;

    public BookService(BookDao bookDao) {
        this.bookDao = bookDao;
    }

    public int addBook(Book book) {
        return bookDao.addBook(book);
    }

    public Book getBookById(int id) {
        return bookDao.getBookById(id);
    }

    public List<Book> getAllBooks() {
        return bookDao.getAllBooks();
    }

    public int updateBook(Book book) {
        return bookDao.updateBook(book);
    }

    @Transactional
    public boolean deleteBook(int id) {
        
        return bookDao.deleteBook(id) > 0;
    }

    public boolean isBookAvailable(int bookId) {
        return bookDao.isBookAvailable(bookId);
    }

     decreaseAvailableCopies(int bookId) {
        bookDao.decreaseAvailableCopies(bookId);
    }

     increaseAvailableCopies(int bookId) {
        bookDao.increaseAvailableCopies(bookId);
    }
}