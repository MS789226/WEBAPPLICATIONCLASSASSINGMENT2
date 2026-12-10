package com.example.library.dao;

import com.example.library.model.Borrower;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Repository
public class BorrowerDao {
    private final JdbcTemplate jdbcTemplate;

    public BorrowerDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int addBorrower(Borrower borrower) {
        String sql = "INSERT INTO borrower (name, email) VALUES (?, ?)";
        return jdbcTemplate.update(sql, borrower.getName(), borrower.getEmail());
    }

    public Borrower getBorrowerById(int id) {
        String sql = "SELECT * FROM borrower WHERE id = ?";
        return jdbcTemplate.queryForObject(sql, new Object[]{id}, new BorrowerRowMapper());
    }

    public List<Borrower> getAllBorrowers() {
        String sql = "SELECT * FROM borrower";
        return jdbcTemplate.query(sql, new BorrowerRowMapper());
    }

    public boolean existsByEmail(String email) {
        String sql = "SELECT COUNT(*) FROM borrower WHERE email = ?";
        Integer count = jdbcTemplate.queryForObject(sql, new Object[]{email}, Integer.class);
        return count != null && count > 0;
    }

    private static final class BorrowerRowMapper implements RowMapper<Borrower> {
        @Override
        public Borrower mapRow(ResultSet rs, int rowNum) throws SQLException {
            return new Borrower(
                rs.getInt("id"),
                rs.getString("name"),
                rs.getString("email")
            );
        }
    }
}