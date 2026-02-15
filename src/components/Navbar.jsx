import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Utilities for smooth scrolling
const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
};
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// NavLink handles both regular links and scroll-to-section on home
function NavLink({ hash, to = '/', children, className, closeMenu }) {
    const location = useLocation();
    const isHome = location.pathname === '/';
    const href = hash ? `/#${hash}` : to;

    const handleClick = e => {
        if (hash && isHome) {
            e.preventDefault();
            scrollToSection(hash);
            if (closeMenu) closeMenu();
        }
    };

    return (
        <Link
            to={href}
            className={className}
            onClick={handleClick}
        >
            {children}
        </Link>
    );
}

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    const closeMenu = () => setMenuOpen(false);

    // Scroll to #about for logo; scroll-to-top for Home
    const handleHeadingClick = e => {
        if (isHome) {
            e.preventDefault();
            scrollToSection('about');
            closeMenu();
        }
    };
    const handleHomeClick = e => {
        if (isHome) {
            e.preventDefault();
            scrollToTop();
            closeMenu();
        }
    };

    // Navbar links arrays for easier rendering
    const navLinks = [
        {
            label: 'Home',
            to: '/',
            handler: handleHomeClick,
            desktop: true
        },
        {
            label: 'About',
            hash: 'about',
        },
        {
            label: 'Services',
            hash: 'services',
        },
        {
            label: 'Contact',
            hash: 'contact',
            highlight: true,
        }
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-8xl mx-auto px-4 sm:px-8 md:px-12 lg:px-[7rem]">
                <div className="flex justify-between items-center py-4">
                    {/* Logo/brand */}
                    <Link
                        to="/#about"
                        className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-800 hover:text-blue-500 transition focus:outline-none"
                        onClick={handleHeadingClick}
                        style={{ cursor: 'pointer' }}
                        aria-label="MD Refrigeration (scroll to About section)"
                    >
                        MD Refrigeration
                    </Link>
                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex space-x-3 sm:space-x-6 lg:space-x-8">
                        {navLinks.map(link =>
                            link.desktop === false ? null :
                                link.label === 'Home' ? (
                                    <li key={link.label}>
                                        <Link
                                            to={link.to}
                                            className="text-gray-700 hover:text-blue-500 transition"
                                            onClick={link.handler}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ) : (
                                    <li key={link.label}>
                                        <NavLink
                                            hash={link.hash}
                                            className={`text-gray-700 hover:text-blue-500 transition${link.highlight ? ' bg-[#E2F89B] px-3 py-1.5 rounded-sm font-semibold' : ''}`}
                                        >
                                            {link.label}
                                        </NavLink>
                                    </li>
                                )
                        )}
                    </ul>
                    {/* Hamburger menu */}
                    <div className="md:hidden flex items-center">
                        <button
                            className="text-gray-800 focus:outline-none"
                            onClick={() => setMenuOpen(open => !open)}
                            aria-label="Toggle navigation menu"
                        >
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {menuOpen
                                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                }
                            </svg>
                        </button>
                    </div>
                </div>
                {/* Mobile menu */}
                <div
                    className={`
                        md:hidden
                        transition-all duration-300
                        overflow-hidden
                        ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                    `}
                    style={{ pointerEvents: menuOpen ? 'auto' : 'none' }}
                >
                    <ul className="flex flex-col bg-white rounded-b shadow space-y-2 pb-4 pt-2 px-2">
                        {/* Home with scroll-to-top */}
                        <li>
                            <Link
                                to="/"
                                className="block text-gray-700 hover:text-blue-500 transition py-2 px-2 rounded"
                                onClick={e => {
                                    handleHomeClick(e);
                                    closeMenu();
                                }}
                            >
                                Home
                            </Link>
                        </li>
                        {/* Other links */}
                        {navLinks.slice(1).map(link => (
                            <li key={link.label}>
                                <NavLink
                                    hash={link.hash}
                                    className={`block text-gray-700 hover:text-blue-500 transition py-2 px-2 rounded${link.highlight ? ' bg-[#E2F89B] font-semibold' : ''}`}
                                    closeMenu={closeMenu}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;