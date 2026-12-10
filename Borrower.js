package com.example.library.model;

import jakarta.validation.constraints.;

 class Borrower {
    private int id;

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

   
    Borrower() {}

    Borrower(int id, String name, String email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }