// frontend/src/Book.jsx
function Book({ id, title, author, price, onDelete }) {
    return (
        <div className="book-row" style={{
            border: '1px solid #ccc',
            margin: '10px 0',
            padding: '15px',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#f9f9f9'
        }}>
            <div className="book-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>{title}</h3>
                <p style={{ margin: '0' }}>
                    <strong>Author:</strong> {author} | <strong>Price:</strong> ${price.toFixed(2)}
                </p>
            </div>

            <button
                onClick={() => onDelete(id)}
                style={{
                    backgroundColor: '#ff4444',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Delete
            </button>
        </div>
    );
}

export default Book;