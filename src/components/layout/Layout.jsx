import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="app-layout">
            <Header />
            <main className="main-content" style={{ paddingTop: '100px', minHeight: '80vh' }}>
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
