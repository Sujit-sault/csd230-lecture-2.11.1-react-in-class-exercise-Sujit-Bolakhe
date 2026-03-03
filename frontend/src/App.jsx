// frontend/src/App.jsx
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './Navbar'
import Home from './Home'
import Book from './Book'
import BookForm from './BookForm'
import Magazine from './Magazine'
import MagazineForm from './MagazineForm'
import Comic from './Comic'
import ComicForm from './ComicForm'
import './App.css'

function App() {
    const [books, setBooks] = useState([]);
    const [magazines, setMagazines] = useState([]);
    const [comics, setComics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/books').then(res => res.json()),
            fetch('/api/magazines').then(res => res.json()),
            fetch('/api/comics').then(res => res.json())
        ]).then(([booksData, magazinesData, comicsData]) => {
            setBooks(booksData);
            setMagazines(magazinesData);
            setComics(comicsData);
            setLoading(false);
        });
    }, []);

    // --- Book Handlers ---
    const handleAddBook = (newBook) => setBooks([...books, newBook]);
    const handleDeleteBook = (id) => {
        if (!window.confirm("Delete this book?")) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setBooks(books.filter(b => b.id !== id)); });
    };
    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatedData) })
            .then(res => res.json())
            .then(savedBook => setBooks(books.map(b => (b.id === id ? savedBook : b))));
    };

    // --- Magazine Handlers ---
    const handleAddMagazine = (newMagazine) => setMagazines([...magazines, newMagazine]);
    const handleDeleteMagazine = (id) => {
        if (!window.confirm("Delete this magazine?")) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setMagazines(magazines.filter(m => m.id !== id)); });
    };
    const handleUpdateMagazine = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatedData) })
            .then(res => res.json())
            .then(savedMagazine => setMagazines(magazines.map(m => (m.id === id ? savedMagazine : m))));
    };

    // --- Comic Handlers ---
    const handleAddComic = (newComic) => setComics([...comics, newComic]);
    const handleDeleteComic = (id) => {
        if (!window.confirm("Delete this comic?")) return;
        fetch(`/api/comics/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setComics(comics.filter(c => c.id !== id)); });
    };
    const handleUpdateComic = (id, updatedData) => {
        fetch(`/api/comics/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updatedData) })
            .then(res => res.json())
            .then(savedComic => setComics(comics.map(c => (c.id === id ? savedComic : c))));
    };

    if (loading) return <h2>Loading...</h2>;

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/inventory" element={
                    <div className="book-list">
                        <h1>Current Inventory</h1>
                        {books.map((b) => (
                            <Book key={b.id} {...b} onDelete={handleDeleteBook} onUpdate={handleUpdateBook} />
                        ))}
                    </div>
                } />
                <Route path="/add" element={
                    <div><h1>Add to Library</h1><BookForm onBookAdded={handleAddBook} /></div>
                } />

                <Route path="/magazines" element={
                    <div className="magazine-list">
                        <h1>Magazine Inventory</h1>
                        {magazines.map((m) => (
                            <Magazine key={m.id} {...m} onDelete={handleDeleteMagazine} onUpdate={handleUpdateMagazine} />
                        ))}
                    </div>
                } />
                <Route path="/magazines/add" element={
                    <div><h1>Add Magazine</h1><MagazineForm onMagazineAdded={handleAddMagazine} /></div>
                } />

                <Route path="/comics" element={
                    <div className="comic-list">
                        <h1>Comic Inventory</h1>
                        {comics.map((c) => (
                            <Comic key={c.id} {...c} onDelete={handleDeleteComic} onUpdate={handleUpdateComic} />
                        ))}
                    </div>
                } />
                <Route path="/comics/add" element={
                    <div><h1>Add Comic</h1><ComicForm onComicAdded={handleAddComic} /></div>
                } />
            </Routes>
        </div>
    )
}

export default App