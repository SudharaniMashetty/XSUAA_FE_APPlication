import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Products from './pages/Products';
import Users from './pages/Users';

function App() {
  return (
    <Router>
      <div style={styles.app}>
        <nav style={styles.nav}>
          <h1 style={styles.title}>OData App</h1>
          <div style={styles.links}>
            <Link to="/" style={styles.link}>Products</Link>
            <Link to="/users" style={styles.link}>Users</Link>
          </div>
        </nav>
        <main style={styles.main}>
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const styles = {
  app: { fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#fafafa' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px', backgroundColor: '#1976D2', color: 'white' },
  title: { margin: 0, fontSize: '20px' },
  links: { display: 'flex', gap: '16px' },
  link: { color: 'white', textDecoration: 'none', fontSize: '16px', padding: '6px 12px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.15)' },
  main: { maxWidth: '960px', margin: '24px auto', padding: '0 16px' },
};

export default App;
