import { Link } from 'react-router-dom';

function Header() {
    return (
        <header className="bg-yellow-900 text-red-500 p-4 text-shadow-2xs text-shadow-sky-300">
            <h1>Machiavelli's Hot Italian Subs</h1>
            <nav className="flex gap-6">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/work">Work</Link>
                <Link to="/resume">Resume</Link>
            </nav>
        </header>
    );
}

export default Header;