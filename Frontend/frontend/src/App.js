import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/books/");
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      console.log("Error fetching books:", err);
    }
  };

  const addBook = async () => {
    if (!title || !releaseYear) {
      alert("Please enter both Title and Release Year!");
      return;
    }

    const bookData = { title, release_year: releaseYear };
    try {
      const response = await fetch("http://127.0.0.1:8000/api/books/create/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookData),
      });

      const data = await response.json();
      setBooks((prev) => [...prev, data]);
      setTitle("");
      setReleaseYear("");
    } catch (err) {
      console.log("Error adding book:", err);
    }
  };

  const updateTitle = async (id, release_year) => {
    if (!newTitle) {
      alert("Please enter a new title!");
      return;
    }

    const bookData = { title: newTitle, release_year };
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookData),
      });

      const data = await response.json();
      setBooks((prev) => prev.map((book) => (book.id === id ? data : book)));
      setNewTitle("");
    } catch (err) {
      console.log("Error updating book:", err);
    }
  };

  const deleteBook = async (id) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/books/${id}`, { method: "DELETE" });
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (err) {
      console.log("Error deleting book:", err);
    }
  };

  return (
    <div className="container">
      <h1>📚 Book Management</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter Book Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter Release Year..."
          value={releaseYear}
          onChange={(e) => setReleaseYear(e.target.value)}
        />
        <button onClick={addBook}>➕ Add Book</button>
      </div>

      <div className="book-container">
        {books.length > 0 ? (
          books.map((book) => (
            <div className="book-card" key={book.id}>
              <p>📖 <strong>Title:</strong> {book.title}</p>
              <p>📅 <strong>Release Year:</strong> {book.release_year}</p>

              <input
                type="text"
                placeholder="New Title..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <button onClick={() => updateTitle(book.id, book.release_year)}>✏️ Update Title</button>
              <button className="delete-btn" onClick={() => deleteBook(book.id)}>❌ Delete</button>
            </div>
          ))
        ) : (
          <p>No books available. Add some books!</p>
        )}
      </div>
    </div>
  );
}

export default App;
