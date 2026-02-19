import { useState } from 'react'
import Book from './Book' // Import our new sub-component
import './App.css'

function App() {
    // 1. Initial data representing what we might get from Spring Boot
    const [books, setBooks] = useState([
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 15.99 },
        { id: 2, title: "1984", author: "George Orwell", price: 12.50 },
        { id: 3, title: "The Hobbit", author: "J.R.R. Tolkien", price: 20.00 }
    ]);

    // 2. Logic to handle selling a specific book
    const handleSell = (bookId) => {
        console.log("Selling book ID:", bookId);
        // Real logic would go here, but for now just an alert
        alert("Sold book with ID: " + bookId);
    };

    return (
        <div className="app-container">
            <h1>Bookstore Inventory</h1>
            <div className="book-list">
                {/* 3. The Loop: Mapping the array to Components */}
                {books.map((b) => (
                    <Book
                        key={b.id}
                        id={b.id}
                        title={b.title}
                        author={b.author}
                        price={b.price}
                        onSell={handleSell}
                    />
                ))}
            </div>
        </div>
    )
}

export default App