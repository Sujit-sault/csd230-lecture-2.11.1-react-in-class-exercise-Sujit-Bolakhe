// frontend/src/Comic.jsx
import { useState } from 'react';

function Comic({ id, title, price, artist, publisher, issueNumber, onDelete, onUpdate }) {
    // 1. Local state for "Edit Mode"
    const [isEditing, setIsEditing] = useState(false);
    const [tempTitle, setTempTitle] = useState(title);
    const [tempPrice, setTempPrice] = useState(price);
    const [tempArtist, setTempArtist] = useState(artist);
    const [tempPublisher, setTempPublisher] = useState(publisher);
    const [tempIssueNumber, setTempIssueNumber] = useState(issueNumber);

    // 2. Handle Save
    const handleSave = () => {
        const updatedComic = {
            id,
            title: tempTitle,
            price: parseFloat(tempPrice),
            artist: tempArtist,
            publisher: tempPublisher,
            issueNumber: parseInt(tempIssueNumber),
            copies: 1
        };

        onUpdate(id, updatedComic);
        setIsEditing(false);
    };

    // 3. Conditional Rendering: EDIT MODE
    if (isEditing) {
        return (
            <div className="comic-row editing" style={{ border: '2px solid #4444ff', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', gap: '10px', backgroundColor: '#eef' }}>
                <input type="text" value={tempTitle} onChange={(e) => setTempTitle(e.target.value)} style={{ flex: 2 }} placeholder="Title" />
                <input type="number" value={tempPrice} onChange={(e) => setTempPrice(e.target.value)} style={{ width: '80px' }} placeholder="Price" />
                <input type="text" value={tempArtist} onChange={(e) => setTempArtist(e.target.value)} style={{ flex: 1 }} placeholder="Artist" />
                <input type="text" value={tempPublisher} onChange={(e) => setTempPublisher(e.target.value)} style={{ flex: 1 }} placeholder="Publisher" />
                <input type="number" value={tempIssueNumber} onChange={(e) => setTempIssueNumber(e.target.value)} style={{ width: '80px' }} placeholder="Issue #" />

                <button onClick={handleSave} style={{ backgroundColor: '#28a745', color: 'white' }}>Save</button>
                <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#6c757d', color: 'white' }}>Cancel</button>
            </div>
        );
    }

    // 4. Conditional Rendering: VIEW MODE
    return (
        <div className="comic-row" style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9f9f9' }}>
            <div className="comic-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>{title}</h3>
                <p style={{ margin: '0' }}>
                    <strong>Artist:</strong> {artist} | <strong>Publisher:</strong> {publisher} | <strong>Issue #:</strong> {issueNumber} | <strong>Price:</strong> ${price.toFixed(2)}
                </p>
            </div>

            <div className="comic-actions">
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>Edit</button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>Delete</button>
            </div>
        </div>
    );
}

export default Comic;