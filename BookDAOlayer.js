package com.example.library.dao;

import com.example.library.model.Book;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Repository
public class BookDao {
    private final JdbcTemplate jdbcTemplate;

    public BookDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int addBook(Book book) {
        String sql = "INSERT INTO book (title, author, isbn, total_copies, available_copies) VALUES (?, ?, ?, ?, ?)";
        return jdbcTemplate.update(sql, book.getTitle(), book.getAuthor(), book.getIsbn(),
                                 book.getTotalCopies(), book.getAvailableCopies());
    }

    public Book getBookById(int id) {
        String sql = "SELECT * FROM book WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{id}, new BookRowMapper());
    }

    public List<Book> getAllBooks() {
        String sql = "SELECT * FROM book";
        return jdbcTemplate.query(sql, new BookRowMapper());
    }

    public int updateBook(Book book) {
        String sql = "UPDATE book SET title = ?, author = ?, isbn = ?, total_copies = ?, available_copies = ? WHERE id = ?";
        return jdbcTemplate.update(sql, book.getTitle(), book.getAuthor(), book.getIsbn(),
                                 book.getTotalCopies(), book.getAvailableCopies(), book.getId());
    }

    public int deleteBook(int id) {
        String sql = "DELETE FROM book WHERE id = ?";
        return jdbcTemplate.update(sql, id);
    }

    public boolean isBookAvailable(int bookId) {
        String sql = "SELECT available_copies > 0 FROM book WHERE id = ?";
        Boolean result = jdbcTemplate.queryForObject(sql, new Object[]{bookId}, Boolean.class);
        return result != null && result;
    }

    public void decreaseAvailableCopies(int bookId) {
        String sql = "UPDATE book SET available_copies = available_copies - 1 WHERE id = ?";
        jdbcTemplate.update(sql, bookId);
    }

    public void increaseAvailableCopies(int bookId) {
        String sql = "UPDATE book SET available_copies = available_copies + 1 WHERE id = ?";
        jdbcTemplate.update(sql, bookId);
    }

    private static final class BookRowMapper implements RowMapper<Book> {
        
        public Book mapRow(ResultSet rs, int rowNum) throws SQLException {
            return new Book(
                rs.getInt("id"),
                rs.getString("title"),
                rs.getString("author"),
                rs.getString("isbn"),
                rs.getInt("total_copies"),
                rs.getInt("available_copies")
            );
        }
    }
}