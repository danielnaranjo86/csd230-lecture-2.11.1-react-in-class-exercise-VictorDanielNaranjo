// frontend/src/App.jsx
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';

import Navbar from './Navbar.jsx';
import Home from './Home.jsx';

import Book from './Book.jsx';
import BookForm from './BookForm.jsx';

import Magazine from './Magazine.jsx';
import MagazineForm from './MagazineForm.jsx';

function App() {
    const [books, setBooks] = useState([]);
    const [magazines, setMagazines] = useState([]);

    const [loadingBooks, setLoadingBooks] = useState(true);
    const [loadingMagazines, setLoadingMagazines] = useState(true);

    // Fetch books
    useEffect(() => {
        fetch('/api/books')
            .then((res) => res.json())
            .then((data) => {
                setBooks(data);
                setLoadingBooks(false);
            });
    }, []);

    // Fetch magazines
    useEffect(() => {
        fetch('/api/magazines')
            .then((res) => res.json())
            .then((data) => {
                setMagazines(data);
                setLoadingMagazines(false);
            });
    }, []);

    // BOOK handlers
    const handleAddBook = (newBook) => setBooks([...books, newBook]);

    const handleDeleteBook = (id) => {
        if (!window.confirm('Delete this book?')) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' }).then((res) => {
            if (res.ok) setBooks(books.filter((b) => b.id !== id));
        });
    };

    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData),
        })
            .then((res) => res.json())
            .then((savedBook) => {
                setBooks(books.map((b) => (b.id === id ? savedBook : b)));
            });
    };

    // MAGAZINE handlers
    const handleAddMagazine = (newMagazine) => setMagazines([...magazines, newMagazine]);

    const handleDeleteMagazine = (id) => {
        if (!window.confirm('Delete this magazine?')) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' }).then((res) => {
            if (res.ok) setMagazines(magazines.filter((m) => m.id !== id));
        });
    };

    const handleUpdateMagazine = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData),
        })
            .then((res) => res.json())
            .then((savedMagazine) => {
                setMagazines(magazines.map((m) => (m.id === id ? savedMagazine : m)));
            });
    };

    if (loadingBooks || loadingMagazines) return <h2>Loading...</h2>;

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <Navbar />

            <Routes>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* BOOKS */}
                <Route
                    path="/inventory"
                    element={
                        <div className="book-list">
                            <h1>Current Inventory</h1>
                            {books.map((b) => (
                                <Book key={b.id} {...b} onDelete={handleDeleteBook} onUpdate={handleUpdateBook} />
                            ))}
                        </div>
                    }
                />

                <Route
                    path="/add"
                    element={
                        <div>
                            <h1>Add to Library</h1>
                            <BookForm onBookAdded={handleAddBook} />
                        </div>
                    }
                />

                {/* MAGAZINES */}
                <Route
                    path="/magazines"
                    element={
                        <div className="book-list">
                            <h1>Magazines</h1>
                            {magazines.map((m) => (
                                <Magazine key={m.id} {...m} onDelete={handleDeleteMagazine} onUpdate={handleUpdateMagazine} />
                            ))}
                        </div>
                    }
                />

                <Route
                    path="/magazines/add"
                    element={
                        <div>
                            <h1>Add Magazine</h1>
                            <MagazineForm onMagazineAdded={handleAddMagazine} />
                        </div>
                    }
                />
            </Routes>
        </div>
    );
}

export default App;