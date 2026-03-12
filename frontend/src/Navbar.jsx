import { Link } from 'react-router';

function Navbar() {
    return (
        <nav style={{
            padding: '1rem',
            backgroundColor: '#222',
            color: 'white',
            marginBottom: '20px',
            display: 'flex',
            gap: '20px',
            borderRadius: '8px',
            flexWrap: 'wrap'
        }}>
            <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏠 Home</Link>
            <Link to="/inventory" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📚 View Inventory</Link>
            <Link to="/add" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add New Book</Link>

            <Link to="/magazines" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📰 View Magazines</Link>
            <Link to="/magazines/add" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Magazine</Link>

            <Link to="/guitars" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🎸 View Guitars</Link>
            <Link to="/guitars/add" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Guitar</Link>

            <Link to="/drumkits" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🥁 View Drum Kits</Link>
            <Link to="/drumkits/add" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>➕ Add Drum Kit</Link>
        </nav>
    );
}

export default Navbar;