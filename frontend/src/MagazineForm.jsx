// frontend/src/MagazineForm.jsx
import { useState } from 'react';

function MagazineForm({ onMagazineAdded }) {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [copies, setCopies] = useState(1);
    const [orderQty, setOrderQty] = useState(0);
    const [currentIssue, setCurrentIssue] = useState(''); // datetime-local: "YYYY-MM-DDTHH:mm"

    const handleSubmit = (e) => {
        e.preventDefault();

        const newMagazine = {
            title,
            price: parseFloat(price),
            copies: parseInt(copies, 10),
            orderQty: parseInt(orderQty, 10),
            currentIssue: currentIssue ? `${currentIssue}:00` : null,
        };

        fetch('/api/magazines', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMagazine),
        })
            .then((response) => response.json())
            .then((savedMagazine) => {
                alert('Magazine Saved!');
                onMagazineAdded(savedMagazine);

                setTitle('');
                setPrice(0);
                setCopies(1);
                setOrderQty(0);
                setCurrentIssue('');
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New Magazine</h3>

            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Copies"
                value={copies}
                onChange={(e) => setCopies(e.target.value)}
                required
            />

            <input
                type="number"
                placeholder="Order Qty"
                value={orderQty}
                onChange={(e) => setOrderQty(e.target.value)}
                required
            />

            <input
                type="datetime-local"
                value={currentIssue}
                onChange={(e) => setCurrentIssue(e.target.value)}
            />

            <button type="submit">Save to Database</button>
        </form>
    );
}

export default MagazineForm;