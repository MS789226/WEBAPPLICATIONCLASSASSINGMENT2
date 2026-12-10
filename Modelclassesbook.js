package com.example.library.model;

import jakarta.validation.constraints.*;

 class Book {
    private int id;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Author is required")
    private String author;

    @NotBlank(message = "ISBN is required")
    @Pattern(regexp = "^(?:\\d{9}[\\dXx]|\\d{13})$", message = "Invalid ISBN format")
    private String isbn;

    @Min(value = 1, message = "Total copies must be at least 1")
    private int totalCopies;

    @Min(value = 0, message = "Available copies cannot be negative")
    @Max(value = 1000, message = "Available copies cannot exceed total copies")
    private int availableCopies;

     Book() {}

     Book(int id, String title, String author, String isbn, int totalCopies, int availableCopies) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.totalCopies = totalCopies;
        this.availableCopies = availableCopies;
    }
