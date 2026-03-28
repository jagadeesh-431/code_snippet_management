import React from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const showEllipsisStart = currentPage > 4;
  const showEllipsisEnd = currentPage < totalPages - 3;

  const visiblePages = pages.filter(p =>
    p === 1 || p === totalPages ||
    (p >= currentPage - 2 && p <= currentPage + 2)
  );

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      marginTop: '28px',
      padding: '16px',
      background: '#fff',
      borderRadius: '14px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    }}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '4px',
          padding: '7px 12px',
          background: 'transparent',
          border: '1.5px solid #e2e8f0',
          borderRadius: '8px',
          color: currentPage === 1 ? '#cbd5e1' : '#475569',
          fontSize: '13px', fontWeight: 500,
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          transition: 'all 150ms',
        }}
        onMouseEnter={e => { if (currentPage !== 1) { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; } }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
      >
        <FiChevronLeft size={14} /> Prev
      </button>

      {showEllipsisStart && (
        <>
          <PageBtn page={1} current={currentPage} onClick={onPageChange} />
          <span style={{ color: '#94a3b8', fontSize: '13px', padding: '0 4px' }}>…</span>
        </>
      )}

      {visiblePages.filter(p => !showEllipsisStart || p !== 1).filter(p => !showEllipsisEnd || p !== totalPages).map(p => (
        <PageBtn key={p} page={p} current={currentPage} onClick={onPageChange} />
      ))}

      {showEllipsisEnd && (
        <>
          <span style={{ color: '#94a3b8', fontSize: '13px', padding: '0 4px' }}>…</span>
          <PageBtn page={totalPages} current={currentPage} onClick={onPageChange} />
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '4px',
          padding: '7px 12px',
          background: 'transparent',
          border: '1.5px solid #e2e8f0',
          borderRadius: '8px',
          color: currentPage === totalPages ? '#cbd5e1' : '#475569',
          fontSize: '13px', fontWeight: 500,
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
          transition: 'all 150ms',
        }}
        onMouseEnter={e => { if (currentPage !== totalPages) { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.borderColor = '#cbd5e1'; } }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
      >
        Next <FiChevronRight size={14} />
      </button>
    </div>
  );
};

const PageBtn = ({ page, current, onClick }) => {
  const isActive = page === current;
  return (
    <button
      onClick={() => onClick(page)}
      style={{
        width: '34px', height: '34px',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: '8px',
        background: isActive ? 'linear-gradient(135deg,#6366f1,#06b6d4)' : 'transparent',
        border: isActive ? 'none' : '1.5px solid #e2e8f0',
        color: isActive ? '#fff' : '#64748b',
        fontSize: '13px', fontWeight: isActive ? 700 : 500,
        cursor: 'pointer',
        boxShadow: isActive ? '0 2px 8px rgba(99,102,241,0.3)' : 'none',
        transition: 'all 150ms',
      }}
    >
      {page}
    </button>
  );
};

export default Pagination;
