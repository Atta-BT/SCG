import React from 'react';

const NavButton = ({ onClick, children, className = '' }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`px-6 py-3 bg-blue-600 text-white rounded ${className}`}
        >
            {children}
        </button>
    );
};

export default NavButton;