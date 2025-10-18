import React from 'react';

const PaginationDebug = ({ 
    currentPage, 
    totalPages, 
    totalElements, 
    pageSize, 
    transactions 
}) => {
    if (process.env.NODE_ENV === 'production') {
        return null; // Don't show in production
    }

    return (
        <div style={{
            position: 'fixed',
            top: '10px',
            right: '10px',
            background: 'rgba(0,0,0,0.8)',
            color: 'white',
            padding: '10px',
            borderRadius: '5px',
            fontSize: '12px',
            zIndex: 9999,
            fontFamily: 'monospace'
        }}>
            <div><strong>Pagination Debug:</strong></div>
            <div>Current Page: {currentPage}</div>
            <div>Total Pages: {totalPages}</div>
            <div>Total Elements: {totalElements}</div>
            <div>Page Size: {pageSize}</div>
            <div>Items on Page: {transactions?.length || 0}</div>
            <div>Expected Range: {currentPage * pageSize + 1}-{Math.min((currentPage + 1) * pageSize, totalElements)}</div>
        </div>
    );
};

export default PaginationDebug;