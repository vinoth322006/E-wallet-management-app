import React from 'react';

const Pagination = ({ 
    currentPage, 
    totalPages, 
    onPageChange, 
    showFirstLast = true,
    showPageNumbers = true,
    maxPageNumbers = 5 
}) => {
    // Handle edge cases - only show pagination if we have more than 1 page
    if (totalPages <= 1) return null;
    
    const safeTotalPages = totalPages;
    const safeCurrentPage = Math.max(0, Math.min(currentPage, safeTotalPages - 1));

    const getPageNumbers = () => {
        const pages = [];
        let startPage = Math.max(0, safeCurrentPage - Math.floor(maxPageNumbers / 2));
        let endPage = Math.min(safeTotalPages - 1, startPage + maxPageNumbers - 1);
        
        // Adjust start page if we're near the end
        if (endPage - startPage + 1 < maxPageNumbers) {
            startPage = Math.max(0, endPage - maxPageNumbers + 1);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    const handlePageChange = (page) => {
        if (page >= 0 && page < safeTotalPages && page !== safeCurrentPage) {
            onPageChange(page);
        }
    };

    return (
        <div style={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '8px',
            flexWrap: 'wrap'
        }}>
            <span style={{
                fontSize: '14px', 
                color: '#666', 
                marginRight: '16px',
                whiteSpace: 'nowrap'
            }}>
                Page {safeCurrentPage + 1} of {safeTotalPages}
            </span>
            
            {safeTotalPages > 0 && (
                <div style={{display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap'}}>
                    {showFirstLast && (
                        <button
                            style={{
                                minWidth: '32px', 
                                height: '32px', 
                                padding: '6px 8px', 
                                border: '1px solid #ddd', 
                                background: safeCurrentPage === 0 ? '#f8f9fa' : 'white', 
                                color: safeCurrentPage === 0 ? '#6c757d' : '#333', 
                                fontSize: '14px', 
                                borderRadius: '4px', 
                                cursor: safeCurrentPage === 0 ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onClick={() => handlePageChange(0)}
                            disabled={safeCurrentPage === 0}
                            title="First Page"
                        >
                            ««
                        </button>
                    )}
                    
                    <button
                        style={{
                            minWidth: '60px', 
                            height: '32px', 
                            padding: '6px 8px', 
                            border: '1px solid #ddd', 
                            background: safeCurrentPage === 0 ? '#f8f9fa' : 'white', 
                            color: safeCurrentPage === 0 ? '#6c757d' : '#333', 
                            fontSize: '14px', 
                            borderRadius: '4px', 
                            cursor: safeCurrentPage === 0 ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onClick={() => handlePageChange(safeCurrentPage - 1)}
                        disabled={safeCurrentPage === 0}
                        title="Previous Page"
                    >
                        Prev
                    </button>

                    {showPageNumbers && getPageNumbers().map(pageNum => (
                        <button
                            key={pageNum}
                            style={{
                                minWidth: '32px', 
                                height: '32px', 
                                padding: '6px 8px', 
                                border: '1px solid #ddd', 
                                background: pageNum === safeCurrentPage ? '#007bff' : 'white', 
                                color: pageNum === safeCurrentPage ? 'white' : '#333', 
                                fontSize: '14px', 
                                borderRadius: '4px', 
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                fontWeight: pageNum === safeCurrentPage ? '600' : '400'
                            }}
                            onClick={() => handlePageChange(pageNum)}
                            title={`Go to page ${pageNum + 1}`}
                        >
                            {pageNum + 1}
                        </button>
                    ))}

                    <button
                        style={{
                            minWidth: '60px', 
                            height: '32px', 
                            padding: '6px 8px', 
                            border: '1px solid #ddd', 
                            background: safeCurrentPage >= safeTotalPages - 1 ? '#f8f9fa' : 'white', 
                            color: safeCurrentPage >= safeTotalPages - 1 ? '#6c757d' : '#333', 
                            fontSize: '14px', 
                            borderRadius: '4px', 
                            cursor: safeCurrentPage >= safeTotalPages - 1 ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onClick={() => handlePageChange(safeCurrentPage + 1)}
                        disabled={safeCurrentPage >= safeTotalPages - 1}
                        title="Next Page"
                    >
                        Next
                    </button>
                    
                    {showFirstLast && (
                        <button
                            style={{
                                minWidth: '32px', 
                                height: '32px', 
                                padding: '6px 8px', 
                                border: '1px solid #ddd', 
                                background: safeCurrentPage >= safeTotalPages - 1 ? '#f8f9fa' : 'white', 
                                color: safeCurrentPage >= safeTotalPages - 1 ? '#6c757d' : '#333', 
                                fontSize: '14px', 
                                borderRadius: '4px', 
                                cursor: safeCurrentPage >= safeTotalPages - 1 ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onClick={() => handlePageChange(safeTotalPages - 1)}
                            disabled={safeCurrentPage >= safeTotalPages - 1}
                            title="Last Page"
                        >
                            »»
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Pagination;