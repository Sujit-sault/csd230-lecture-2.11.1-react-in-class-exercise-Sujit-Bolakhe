// frontend/src/ComicForm.jsx
import { useState } from 'react';

function ComicForm({ onComicAdded }) {
    // 1. Define state for each input field
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [artist, setArtist] = useState('');
    const [publisher, setPublisher] = useState('');
    const [issueNumber, setIssueNumber] = useState(1);

    // 2. The Submit Handler
    const handleSubmit = (e) => {
        e.preventDefault();

        const newComic = {
            title,
            price,
            artist,
            publisher,
            issueNumber,
            copies: 1
        };

        // 3. POST to Spring Boot
        fetch('/api/comics', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newComic),
        })
            .then(response => response.json())
            .then(savedComic => {
                alert("Comic Saved!");
                onComicAdded(savedComic);
                // 4. Clear the form
                setTitle('');
                setPrice(0);
                setArtist('');
                setPublisher('');
                setIssueNumber(1);
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New Comic</h3>
            <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <input type="text" placeholder="Artist" value={artist} onChange={(e) => setArtist(e.target.value)} required />
            <input type="text" placeholder="Publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} required />
            <input type="number" placeholder="Issue Number" value={issueNumber} onChange={(e) => setIssueNumber(e.target.value)} required />
            <button type="submit">Save to Database</button>
        </form>
    );
}

export default ComicForm;