import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// --- 1. Page Components ---
// All components defined as simple functions within the same file.

const Home = () => (
  <div style={{ padding: '20px', border: '1px solid #4CAF50', borderRadius: '5px' }}>
    <h2>Home Page 🏠</h2>
    <p>Welcome to our application's main page!</p>
  </div>
);

const Courses = () => (
  <div style={{ padding: '20px', border: '1px solid #2196F3', borderRadius: '5px' }}>
    <h2>Courses Page 📚</h2>
    <p>Here you can explore our list of available educational courses.</p>
  </div>
);

const Contact = () => (
  <div style={{ padding: '20px', border: '1px solid #FF9800', borderRadius: '5px' }}>
    <h2>Contact Page 📞</h2>
    <p>Get in touch with us via phone or email.</p>
  </div>
);


// --- 2. Navigation Component ---

const Navbar = () => {
  return (
    <nav style={{ 
      marginBottom: '30px', 
      padding: '15px', 
      backgroundColor: '#333',
    }}>
      <ul style={{ 
        listStyle: 'none', 
        padding: 0, 
        margin: 0, 
        display: 'flex', 
        gap: '25px' 
      }}>
        <li>
          {/* Use the Link component for navigation */}
          <Link to="/" style={linkStyle}>Home</Link>
        </li>
        <li>
          <Link to="/courses" style={linkStyle}>Courses</Link>
        </li>
        <li>
          <Link to="/contact" style={linkStyle}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

// Simple style for the navigation links
const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '18px'
};


// --- 3. Main App Component with Routing ---

function App() {
  return (
    // BrowserRouter must wrap the entire application
    <BrowserRouter>
      <div className="App" style={{ fontFamily: 'Arial, sans-serif' }}>
        <h1 style={{ textAlign: 'center', color: '#333' }}>React Single-File Router Example</h1>
        
        {/* Navigation links at the top */}
        <Navbar /> 
        
        {/* Routes defines the area where the components are displayed */}
        <Routes>
          {/* Define Route paths and map them to the element (component) */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Fallback route for 404 */}
          <Route path="*" element={<h2 style={{ color: 'red' }}>404 - Page Not Found</h2>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;