package com.example.library.controller;

import com.example.library.model.Book;
import com.example.library.service.BookService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/books")
public class BookController {
    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public String listBooks(Model model) {
        List<Book> books = bookService.getAllBooks();
        model.addAttribute("books", books);
        return "books/list";
    }

    @GetMapping("/add")
    public String showAddForm(Model model) {
        model.addAttribute("book", new Book());
        return "books/add";
    }

    @PostMapping("/add")
    public String addBook(@Valid @ModelAttribute("book") Book book, BindingResult result, Model model) {
        if (result.hasErrors()) {
            return "books/add";
        }

        
        int id = bookService.addBook(book);
        if (id > 0) {
            return "redirect:/books";
        } else {
            model.addAttribute("error", "Failed to add book");
            return "books/add";
        }
    }

    @GetMapping("/edit/{id}")
    public String showEditForm(@PathVariable int id, Model model) {
        Book book = bookService.getBookById(id);
        if (book == null) {
            return "redirect:/books";
        }
        model.addAttribute("book", book);
        return "books/edit";
    }

    @PostMapping("/edit/{id}")
    public String updateBook(@PathVariable int id, @Valid @ModelAttribute("book") Book book,
                            BindingResult result, Model model) {
        if (result.hasErrors()) {
            book.setId(id);
            return "books/edit";
        }

        book.setId(id);
        int updated = bookService.updateBook(book);
        if (updated > 0) {
            return "redirect:/books";
        } else {
            model.addAttribute("error", "Failed to update book");
            return "books/edit";
        }
    }

    @GetMapping("/delete/{id}")
    public String deleteBook(@PathVariable int id) {
        
        boolean deleted = bookService.deleteBook(id);
        if (deleted) {
            return "redirect:/books";
        }
        return "redirect:/books?error=Cannot delete book with active borrowings";
    }
}