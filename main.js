"use strict";
//Web 240  -   Wendy Kramer Assignment 10|| Library Due April 8, 2025

// Create Library and Librarian objects to manage book system
const library = new Library();
const librarian = new Librarian(library);

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const output = document.getElementById("output");
  const message = document.getElementById("message");
  const inventoryDiv = document.getElementById("inventory");

  //Add initial books when page loads
  const starterBooks = [
    new FictionBook("The Hobbit", "J.R.R. Tolkien", 1937),
    new FictionBook("1984", "George Orwell", 1949),
    new SelfHelpBook("Atomic Habits", "James Clear", 2018),
    new GeneralBook("Food: A Love Story", "Jim Gaffigan", 2014, "Comedy"),
    new GeneralBook("My Name Is Barbra", "Barbra Streisand", 2023, "Memoir"),
  ];

  starterBooks.forEach((book) => {
    if (book) {
      book.isCheckedOut = false;
      librarian.add(book);
    }
  });

  update();

  // Form Create and add new book
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const year = parseInt(document.getElementById("year").value);
    let genre = document.getElementById("genre").value;
    const genreInput = document.getElementById("genreInput").value.trim();

    if (genre === "Other" && genreInput) {
      genre = genreInput;
    }

    // Create book type based on genre
    let book;
    switch (genre) {
      case "Fiction":
        book = new FictionBook(title, author, year);
        break;
      case "Self-Help":
        book = new SelfHelpBook(title, author, year);
        break;
      default:
        book = new GeneralBook(title, author, year, genre);
    }

    book.dateAdded = new Date().toLocaleDateString();
    librarian.add(book);
    showMessage("Book added!");
    update();
    form.reset();
  });

  // Handle check in/out and deletion from book list
  output.addEventListener("click", (e) => {
    const title = e.target.dataset.title;
    if (e.target.classList.contains("check-out")) {
      librarian.checkOut(title);
      showMessage("Checked out!");
    } else if (e.target.classList.contains("check-in")) {
      librarian.checkIn(title);
      showMessage("Checked in!");
    } else if (e.target.classList.contains("delete")) {
      if (confirm(`Are you sure you want to delete "${title}"?`)) {
        librarian.remove(title);
        showMessage(`"${title}" has been deleted.`);
      } else {
        showMessage(`Cancelled deletion of "${title}".`);
      }
    }
    update();
  });

  document.getElementById("availableOnly").addEventListener("change", update);

  //Function to show user messages

  function showMessage(msg) {
    message.textContent = msg;
    setTimeout(() => (message.textContent = ""), 2000);
  }

  //Update the book list and inventory
  function update() {
    const showAvailableOnly = document.getElementById("availableOnly").checked;
    output.innerHTML = "";
    inventoryDiv.innerHTML = "";
    const allBooks = [];

    for (let genre in library.sections) {
      const section = library.sections[genre];
      const filteredBooks = section.books.filter(
        (book) => !showAvailableOnly || !book.isCheckedOut
      );

      // Sort alphabetically by title
      filteredBooks.sort((a, b) => a.title.localeCompare(b.title));

      if (filteredBooks.length === 0) continue;

      const div = document.createElement("div");
      div.innerHTML = `<h3>${genre}</h3>`;
      const ul = document.createElement("ul");

      filteredBooks.forEach((book) => {
        const li = document.createElement("li");

        li.innerHTML = `<span><strong>${book.title}</strong> by ${
          book.author
        } (${book.year}) - 
                        <em>${
                          book.isCheckedOut ? "Checked Out" : "Available"
                        }</em><br/>
                        <small>Added: ${book.dateAdded || "N/A"}</small></span>
                        <span>
                            ${
                              book.isCheckedOut
                                ? `<button class="check-in" data-title="${book.title}">Check In</button>`
                                : `<button class="check-out" data-title="${book.title}">Check Out</button>`
                            }
                            <button class ="delete" data-title="${
                              book.title
                            }">Delete</button>
                        </span>`;
        ul.appendChild(li);

        console.log("Book pushed to inventory:", book.title);

        allBooks.push({
          title: book.title,
          author: book.author,
          genre,
          status: book.isCheckedOut ? "Checked Out" : "Available",
          dateAdded: book.dateAdded || "N/A",
        });
      });

      div.appendChild(ul);
      output.appendChild(div);
    }

    console.log("Final inventory book list:", allBooks);
    if (allBooks.length > 0) {
      const list = document.createElement("ul");
      allBooks.forEach((book) => {
        const item = document.createElement("li");
        item.innerHTML = `
        <strong>${book.title}</strong> by ${book.author}
        <span style="color:#555">[${book.genre}]</span> – 
        <span style="color:${
          book.status === "Checked Out" ? "red" : "green"
        }; font-weight: bold">
          ${book.status}
        </span> – 
        <small>Added on ${book.dateAdded}</small>
      `;
        list.appendChild(item);
      });
      inventoryDiv.appendChild(list);
    } else {
      inventoryDiv.textContent = "📭 No books in inventory.";
    }
  }
});
