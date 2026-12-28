//your JS code here. If required.
// Book Class
class Book {
    constructor(title, author, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
    }
}

// UI Class
class UI {

    static displayBooks() {
        const books = Store.getBooks();

        books.forEach(book => UI.addBookToList(book));
    }

    static addBookToList(book) {
        const list = document.getElementById("book-list");

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td>
                <button class="delete">X</button>
            </td>
        `;

        list.appendChild(row);
    }

    static deleteBook(element) {
        if (element.classList.contains("delete")) {
            element.parentElement.parentElement.remove();
        }
    }

    static clearFields() {
        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
        document.getElementById("isbn").value = "";
    }
}

// Store Class
class Store {

    static getBooks() {
        return [];
    }

    static addBook(book) {
        // Add book to the list
    }

    static removeBook(isbn) {
        // Remove book from the list
    }
}

// Display books
document.addEventListener("DOMContentLoaded", UI.displayBooks);

// Add Book Event
document.getElementById("book-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const isbn = document.getElementById("isbn").value.trim();

    if (title === "" || author === "" || isbn === "") {
        alert("Please fill in all fields");
        return;
    }

    const book = new Book(title, author, isbn);

    UI.addBookToList(book);

    UI.clearFields();
});

// Delete Book Event
document.getElementById("book-list").addEventListener("click", function(e) {
    UI.deleteBook(e.target);
});