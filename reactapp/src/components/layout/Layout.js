import React from 'react';
import Header from './Header';
import Sidebar from '../Sidebar';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="banking-layout">
            <Sidebar />
            <div className="main-layout">
                <Header />
                <main className="content-area">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;