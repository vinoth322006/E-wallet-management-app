import React from 'react';

const SortableHeader = ({ field, currentSort, currentDir, onSort, children }) => {
    const handleClick = () => {
        onSort(field);
    };

    const getSortIcon = () => {
        if (currentSort !== field) return '↕️';
        return currentDir === 'asc' ? '⬆️' : '⬇️';
    };

    return (
        <th 
            className="sortable-header" 
            onClick={handleClick}
            style={{ cursor: 'pointer', userSelect: 'none' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {children}
                <span style={{ fontSize: '12px' }}>{getSortIcon()}</span>
            </div>
        </th>
    );
};

export default SortableHeader;