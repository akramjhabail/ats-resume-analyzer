import React from 'react';
import { Link } from 'react-router-dom';
import { FileSearch } from 'lucide-react';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <FileSearch size={28} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
            ATS Analyzer
          </Link>
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;