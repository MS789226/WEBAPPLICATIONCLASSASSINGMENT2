package com.example.library.dao;

import com.example.library.model.Borrowing;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDate;
import java.util.List;

@Repository
public class BorrowingDao {
    private final JdbcTemplate jdbcTemplate;

    public BorrowingDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int createBorrowing(Borrowing borrowing) {
        String sql = "INSERT INTO borrowing (book_id, borrower_id, borrow_date, due_date) VALUES (?, ?, ?, ?)";
        return jdbcTemplate.update(sql,
            borrowing.getBookId(),
            borrowing.getBorrowerId(),
            borrowing.getBorrowDate(),
            borrowing.getDueDate()
        );
    }

    public List<Borrowing> getActiveBorrowings() {
        String sql = "SELECT * FROM borrowing WHERE return_date IS NULL";
        return jdbcTemplate.query(sql, new BorrowingRowMapper());
    }

    public Borrowing getBorrowingById(int id) {
        String sql = "SELECT * FROM borrowing WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{id}, new BorrowingRowMapper());
    }

    public int returnBook(int borrowingId, LocalDate returnDate) {
        String sql = "UPDATE borrowing SET return_date = ? WHERE id = ?";
        return jdbcTemplate.update(sql, returnDate, borrowingId);
    }

    public boolean isAlreadyReturned(int borrowingId) {
        String sql = "SELECT return_date IS NOT NULL FROM borrowing WHERE id = ?";
        Boolean result = jdbcTemplate.queryForObject(sql, new Object[]{borrowingId}, Boolean.class);
        return result != null && result;
    }

    private static final class BorrowingRowMapper implements RowMapper<Borrowing> {
        @Override
        public Borrowing mapRow(ResultSet rs, int rowNum) throws SQLException {
            return new Borrowing(
                rs.getInt("id"),
                rs.getInt("book_id"),
                rs.getInt("borrower_id"),
                rs.getDate("borrow_date").toLocalDate(),
                rs.getDate("due_date").toLocalDate(),
                rs.getDate("return_date") != null ? rs.getDate("return_date").toLocalDate() : null
            );
        }
    }
}