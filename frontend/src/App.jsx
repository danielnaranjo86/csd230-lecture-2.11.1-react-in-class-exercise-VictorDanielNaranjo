import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';

import Navbar from './Navbar.jsx';
import Home from './Home.jsx';

import Book from './Book.jsx';
import BookForm from './BookForm.jsx';

import Magazine from './Magazine.jsx';
import MagazineForm from './MagazineForm.jsx';

import Guitar from './Guitar.jsx';
import GuitarForm from './GuitarForm.jsx';

import DrumKit from './DrumKit.jsx';
import DrumKitForm from './DrumKitForm.jsx';

function App() {
    const [books, setBooks] = useState([]);
    const [magazines, setMagazines] = useState([]);
    const [guitars, setGuitars] = useState([]);
    const [drumKits, setDrumKits] = useState([]);

    const [loadingBooks, setLoadingBooks] = useState(true);
    const [loadingMagazines, setLoadingMagazines] = useState(true);
    const [loadingGuitars, setLoadingGuitars] = useState(true);
    const [loadingDrumKits, setLoadingDrumKits] = useState(true);

    useEffect(() => {
        fetch('/api/books')
            .then(res => res.json())
            .then(data => {
                setBooks(data);
                setLoadingBooks(false);
            });
    }, []);

    useEffect(() => {
        fetch('/api/magazines')
            .then(res => res.json())
            .then(data => {
                setMagazines(data);
                setLoadingMagazines(false);
            });
    }, []);

    useEffect(() => {
        fetch('/api/guitars')
            .then(res => res.json())
            .then(data => {
                setGuitars(data);
                setLoadingGuitars(false);
            })
            .catch(() => setLoadingGuitars(false));
    }, []);

    useEffect(() => {
        fetch('/api/drumkits')
            .then(res => res.json())
            .then(data => {
                setDrumKits(data);
                setLoadingDrumKits(false);
            })
            .catch(() => setLoadingDrumKits(false));
    }, []);

    const handleAddBook = (newBook) => setBooks([...books, newBook]);
    const handleAddMagazine = (newMagazine) => setMagazines([...magazines, newMagazine]);
    const handleAddGuitar = (newGuitar) => setGuitars([...guitars, newGuitar]);
    const handleAddDrumKit = (newDrumKit) => setDrumKits([...drumKits, newDrumKit]);

    const handleDeleteBook = (id) => {
        if (!window.confirm('Delete this book?')) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setBooks(books.filter(b => b.id !== id));
            });
    };

    const handleDeleteMagazine = (id) => {
        if (!window.confirm('Delete this magazine?')) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setMagazines(magazines.filter(m => m.id !== id));
            });
    };

    const handleDeleteGuitar = (id) => {
        if (!window.confirm('Delete this guitar?')) return;
        fetch(`/api/guitars/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setGuitars(guitars.filter(g => g.id !== id));
            });
    };

    const handleDeleteDrumKit = (id) => {
        if (!window.confirm('Delete this drum kit?')) return;
        fetch(`/api/drumkits/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setDrumKits(drumKits.filter(d => d.id !== id));
            });
    };

    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedBook => {
                setBooks(books.map(b => (b.id === id ? savedBook : b)));
            });
    };

    const handleUpdateMagazine = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedMagazine => {
                setMagazines(magazines.map(m => (m.id === id ? savedMagazine : m)));
            });
    };

    const handleUpdateGuitar = (id, updatedData) => {
        fetch(`/api/guitars/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedGuitar => {
                setGuitars(guitars.map(g => (g.id === id ? savedGuitar : g)));
            });
    };

    const handleUpdateDrumKit = (id, updatedData) => {
        fetch(`/api/drumkits/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedDrumKit => {
                setDrumKits(drumKits.map(d => (d.id === id ? savedDrumKit : d)));
            });
    };

    if (loadingBooks || loadingMagazines || loadingGuitars || loadingDrumKits) {
        return <h2>Loading...</h2>;
    }

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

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

                <Route
                    path="/guitars"
                    element={
                        <div className="book-list">
                            <h1>Guitars</h1>
                            {guitars.map((g) => (
                                <Guitar key={g.id} {...g} onDelete={handleDeleteGuitar} onUpdate={handleUpdateGuitar} />
                            ))}
                        </div>
                    }
                />

                <Route
                    path="/guitars/add"
                    element={
                        <div>
                            <h1>Add Guitar</h1>
                            <GuitarForm onGuitarAdded={handleAddGuitar} />
                        </div>
                    }
                />

                <Route
                    path="/drumkits"
                    element={
                        <div className="book-list">
                            <h1>Drum Kits</h1>
                            {drumKits.map((d) => (
                                <DrumKit key={d.id} {...d} onDelete={handleDeleteDrumKit} onUpdate={handleUpdateDrumKit} />
                            ))}
                        </div>
                    }
                />

                <Route
                    path="/drumkits/add"
                    element={
                        <div>
                            <h1>Add Drum Kit</h1>
                            <DrumKitForm onDrumKitAdded={handleAddDrumKit} />
                        </div>
                    }
                />
            </Routes>
        </div>
    );
}

export default App;