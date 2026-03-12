import { useState } from 'react';

function DrumKit({ id, title, brand, price, copies, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempTitle, setTempTitle] = useState(title ?? '');
    const [tempBrand, setTempBrand] = useState(brand ?? '');
    const [tempPrice, setTempPrice] = useState(price ?? 0);
    const [tempCopies, setTempCopies] = useState(copies ?? 1);

    const handleSave = () => {
        const updatedDrumKit = {
            id,
            title: tempTitle,
            brand: tempBrand,
            price: parseFloat(tempPrice),
            copies: parseInt(tempCopies, 10),
        };

        onUpdate(id, updatedDrumKit);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div
                className="book-row editing"
                style={{
                    border: '2px solid #4444ff',
                    margin: '10px 0',
                    padding: '15px',
                    borderRadius: '8px',
                    display: 'flex',
                    gap: '10px',
                    backgroundColor: '#eef'
                }}
            >
                <input
                    type="text"
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    style={{ flex: 2 }}
                />
                <input
                    type="text"
                    value={tempBrand}
                    onChange={(e) => setTempBrand(e.target.value)}
                    style={{ flex: 1 }}
                />
                <input
                    type="number"
                    value={tempPrice}
                    onChange={(e) => setTempPrice(e.target.value)}
                    style={{ width: '80px' }}
                />
                <input
                    type="number"
                    value={tempCopies}
                    onChange={(e) => setTempCopies(e.target.value)}
                    style={{ width: '80px' }}
                />

                <button onClick={handleSave} style={{ backgroundColor: '#28a745', color: 'white' }}>
                    Save
                </button>
                <button onClick={() => setIsEditing(false)} style={{ backgroundColor: '#6c757d', color: 'white' }}>
                    Cancel
                </button>
            </div>
        );
    }

    return (
        <div
            className="book-row"
            style={{
                border: '1px solid #ccc',
                margin: '10px 0',
                padding: '15px',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#f9f9f9',
                color: 'black'
            }}
        >
            <div className="book-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>{title}</h3>
                <p style={{ margin: '0' }}>
                    <strong>Brand:</strong> {brand} | <strong>Price:</strong> ${Number(price ?? 0).toFixed(2)} | <strong>Copies:</strong> {copies ?? 1}
                </p>
            </div>

            <div className="book-actions">
                <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#ffc107', marginRight: '5px' }}>
                    Edit
                </button>
                <button onClick={() => onDelete(id)} style={{ backgroundColor: '#ff4444', color: 'white' }}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default DrumKit;