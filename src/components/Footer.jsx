import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            textAlign: 'center',
            padding: '2rem',
            background: 'var(--bg-secondary)',
            color: 'var(--text-secondary)',
            marginTop: '4rem',
            borderTop: '1px solid rgba(255,255,255,0.05)'
        }}>
            <p>&copy; {new Date().getFullYear()} Vijaya Mahalakshmi Gannavarapu. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
