// frontend/src/Magazine.jsx
import { useState } from 'react';

function Magazine({ id, title, price, copies, orderQty, currentIssue, onDelete, onUpdate }) {
    // 1. Local state for "Edit Mode"
    const [isEditing, setIsEditing] = useState(false);

    const [tempTitle, setTempTitle] = useState(title ?? '');
    const [tempPrice, setTempPrice] = useState(price ?? 0);
    const [tempCopies, setTempCopies] = useState(copies ?? 1);
    const [tempOrderQty, setTempOrderQty] = useState(orderQty ?? 0);

    // For <input type="datetime-local"> we need "YYYY-MM-DDTHH:mm"
    const toDatetimeLocal = (value) => {
        if (!value) return '';
        // If backend sends ISO like "2026-03-03T15:30:00", slice works.
        // If it includes milliseconds/timezone, slice still gets the correct local-input shape.
        return String(value).slice(0, 16);
    };

    const [tempCurrentIssue, setTempCurrentIssue] = useState(toDatetimeLocal(currentIssue));

    // 2. Handle Save
    const handleSave = () => {
        const updatedMagazine = {
            id,
            title: tempTitle,
            price: parseFloat(tempPrice),
            copies: parseInt(tempCopies, 10),
            orderQty: parseInt(tempOrderQty, 10),
            // Spring LocalDateTime typically accepts ISO "YYYY-MM-DDTHH:mm:ss"
            currentIssue: tempCurrentIssue ? `${tempCurrentIssue}:00` : null,
        };

        onUpdate(id, updatedMagazine);
        setIsEditing(false);
    };

    // 3. Conditional Rendering: EDIT MODE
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
                    alignItems: 'center',
                    backgroundColor: '#f9f9f9',
                    color: 'black',
                }}
            >
                <input
                    type="text"
                    value={tempTitle}
                    onChange={(e) => setTempTitle(e.target.value)}
                    style={{ flex: 1 }}
                />
                <input
                    type="number"
                    value={tempPrice}
                    onChange={(e) => setTempPrice(e.target.value)}
                    style={{ width: '100px' }}
                />
                <input
                    type="number"
                    value={tempCopies}
                    onChange={(e) => setTempCopies(e.target.value)}
                    style={{ width: '90px' }}
                />
                <input
                    type="number"
                    value={tempOrderQty}
                    onChange={(e) => setTempOrderQty(e.target.value)}
                    style={{ width: '110px' }}
                />
                <input
                    type="datetime-local"
                    value={tempCurrentIssue}
                    onChange={(e) => setTempCurrentIssue(e.target.value)}
                    style={{ width: '190px' }}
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

    // 4. Conditional Rendering: VIEW MODE
    const prettyIssue = currentIssue ? String(currentIssue).replace('T', ' ') : '—';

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
                color: 'black',
            }}
        >
            <div className="book-info" style={{ textAlign: 'left' }}>
                <h3 style={{ margin: '0 0 5px 0' }}>{title}</h3>
                <p style={{ margin: '0' }}>
                    <strong>Price:</strong> ${Number(price ?? 0).toFixed(2)} | <strong>Copies:</strong> {copies ?? 1}
                </p>
                <p style={{ margin: '0' }}>
                    <strong>Order Qty:</strong> {orderQty ?? 0} | <strong>Current Issue:</strong> {prettyIssue}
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

export default Magazine;