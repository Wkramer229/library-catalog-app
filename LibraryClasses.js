"use strict";
//Web 240  -  Wendy Kramer Assignment 10|| Library Due April 8, 2025

// Abstract Book class

class Book {
  constructor(title, author, year, genre) {
    if (new.target === Book) {
      throw new Error("Cannot create Book directly.");
    }
    this.title = title;
    this.author = author;
    this.year = year;
    this.genre = genre;
    this.dateAdded = new Date().toLocaleDateString();
    this.isCheckedOut = false;
  }
  //Mark book as checked out
  checkOut() {
    this.isCheckedOut = true;
  }

  //Mark book as returned
  checkIn() {
    this.isCheckedOut = false;
  }
}

// Subclass inherits from Book
class FictionBook extends Book {
  constructor(title, author, year) {
    super(title, author, year, "Fiction");
  }
}

class SelfHelpBook extends Book {
  constructor(title, author, year) {
    super(title, author, year, "Self-Help");
  }
}

class GeneralBook extends Book {
  constructor(title, author, year, genre) {
    super(title, author, year, genre);
  }
}

//Section class represents a genre
class Section {
  constructor(name) {
    this.name = name;
    this.books = [];
  }
  // Add a book to this section
  addBook(book) {
    this.books.push(book);
  }
}

//Library class manages all sections and books
class Library {
  constructor() {
    this.sections = {};
  }

  // Adds a book to the correct section (or creates it)
  addBook(book) {
    const genre = book.genre;
    if (!this.sections[genre]) {
      this.sections[genre] = new Section(genre);
    }
    this.sections[genre].addBook(book);
  }
  // Checks out a book by title
  checkOutBook(title) {
    for (let genre in this.sections) {
      const book = this.sections[genre].books.find(
        (b) => b.title === title && !b.isCheckedOut
      );
      if (book) {
        book.checkOut();
        return;
      }
    }
  }

  // Returns a book to the library
  checkInBook(title) {
    for (let genre in this.sections) {
      const book = this.sections[genre].books.find(
        (b) => b.title === title && b.isCheckedOut
      );
      if (book) {
        book.checkIn();
        return;
      }
    }
  }

  // Deletes a book by title
  deleteBook(title) {
    for (let genre in this.sections) {
      const index = this.sections[genre].books.findIndex(
        (b) => b.title === title
      );
      if (index !== -1) {
        this.sections[genre].books.splice(index, 1);
        if (this.sections[genre].books.length === 0) {
          delete this.sections[genre];
        }
        return;
      }
    }
  }
}

//Librarian is the controller
class Librarian {
  constructor(library) {
    this.library = library;
  }

  add(book) {
    this.library.addBook(book);
  }

  checkOut(title) {
    this.library.checkOutBook(title);
  }

  checkIn(title) {
    this.library.checkInBook(title);
  }

  remove(title) {
    this.library.deleteBook(title);
  }
}

//Classes globally accessible to main.js
window.Book = Book;
window.FictionBook = FictionBook;
window.SelfHelpBook = SelfHelpBook;
window.GeneralBook - GeneralBook;
window.Library = Library;
window.Librarian = Librarian;
