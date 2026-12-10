package com.example.library.model;

import java.time.LocalDate;

public class Borrowing {
    private int id;
    private int bookId;
    private int borrowerId;
    private LocalDate borrowDate;
    private LocalDate dueDate;
    private LocalDate returnDate;

  
    public Borrowing() {}

    public Borrowing(int id, int bookId, int borrowerId, LocalDate borrowDate, LocalDate dueDate, LocalDate returnDate) {
        this.id = id;
        this.bookId = bookId;
        this.borrowerId = borrowerId;
        this.borrowDate = borrowDate;
        this.dueDate = dueDate;
        this.returnDate = returnDate;
    }