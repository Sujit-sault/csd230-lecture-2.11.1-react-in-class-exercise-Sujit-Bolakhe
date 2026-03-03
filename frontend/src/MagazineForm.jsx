// frontend/src/MagazineForm.jsx
import { useState } from 'react';

function MagazineForm({ onMagazineAdded }) {
    // 1. Define state for each input field
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [orderQty, setOrderQty] = useState(1);
    const [currentIssue, setCurrentIssue] = useState('');

    // 2. The Submit Handler
    const handleSubmit = (e) => {
        e.preventDefault(); // Stop the page from reloading!

        const newMagazine = {
            title,
            price,
            orderQty,
            copies: 1,
            currentIssue: currentIssue ? new Date(currentIssue).toISOString() : new Date().toISOString()
        };

        // 3. POST to Spring Boot
        fetch('/api/magazines', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMagazine),
        })
            .then(response => response.json())
            .then(savedMagazine => {
                alert("Magazine Saved!");
                onMagazineAdded(savedMagazine); // Tell the parent to update the list
                // 4. Clear the form
                setTitle('');
                setPrice(0);
                setOrderQty(1);
                setCurrentIssue('');
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New Magazine</h3>
            <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <input type="number" placeholder="Order Qty" value={orderQty} onChange={(e) => setOrderQty(e.target.value)} required />
            <input type="date" placeholder="Current Issue Date" value={currentIssue} onChange={(e) => setCurrentIssue(e.target.value)} required />
            <button type="submit">Save to Database</button>
        </form>
    );
}

export default MagazineForm;