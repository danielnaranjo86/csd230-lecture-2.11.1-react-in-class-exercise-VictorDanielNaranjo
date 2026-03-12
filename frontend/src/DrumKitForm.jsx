import { useState } from 'react';

function DrumKitForm({ onDrumKitAdded }) {
    const [title, setTitle] = useState('');
    const [brand, setBrand] = useState('');
    const [price, setPrice] = useState(0);
    const [copies, setCopies] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newDrumKit = {
            title,
            brand,
            price: parseFloat(price),
            copies: parseInt(copies, 10),
        };

        fetch('/api/drumkits', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newDrumKit),
        })
            .then(response => response.json())
            .then(savedDrumKit => {
                alert('DrumKit Saved!');
                onDrumKitAdded(savedDrumKit);
                setTitle('');
                setBrand('');
                setPrice(0);
                setCopies(1);
            });
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New DrumKit</h3>
            <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <input type="text" placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} required />
            <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
            <input type="number" placeholder="Copies" value={copies} onChange={(e) => setCopies(e.target.value)} required />
            <button type="submit">Save to Database</button>
        </form>
    );
}

export default DrumKitForm;
