import React, { useState } from 'react';
import { FiSearch, FiSliders, FiHeart, FiX } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';

const FilterBar = ({ onSearch, onCategoryChange, onTagChange, onFavoritesToggle, isFavoritesOnly = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');

  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch?.(term);
  };

  const handleCategoryChange = (e) => {
    const cat = e.target.value;
    setCategory(cat);
    onCategoryChange?.(cat);
  };

  const handleTagChange = (e) => {
    const t = e.target.value;
    setTag(t);
    onTagChange?.(t);
  };

  const clearSearch = () => {
    setSearchTerm('');
    onSearch?.('');
  };

  return (
    <aside style={{
      background: '#fff',
      borderRadius: '14px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.04)',
      overflow: 'hidden',
      position: 'sticky',
      top: '76px',
    }}>
      {/* Sidebar header */}
      <div style={{
        padding: '16px 18px',
        borderBottom: '1px solid #f1f5f9',
        background: 'linear-gradient(135deg,#f8fafc,#eef2ff)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          width: '30px', height: '30px', borderRadius: '8px',
          background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
          color: '#fff', fontSize: '14px',
        }}>
          <FiSliders />
        </span>
        <span style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>Filters</span>
      </div>

      <div style={{ padding: '18px' }}>
        {/* Search */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'block', marginBottom: '7px',
            fontSize: '11px', fontWeight: 700, color: '#64748b',
            textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>
            Search
          </label>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: '#f8fafc',
            border: '1.5px solid #e2e8f0',
            borderRadius: '10px',
            padding: '9px 12px',
            transition: 'border-color 150ms, box-shadow 150ms',
          }}
            onFocusCapture={e => {
              e.currentTarget.style.borderColor = '#6366f1';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)';
            }}
            onBlurCapture={e => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <FiSearch style={{ color: '#94a3b8', flexShrink: 0, fontSize: '14px' }} />
            <input
              id="search"
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Title or tags…"
              style={{
                flex: 1, border: 'none', background: 'transparent',
                fontSize: '13px', color: '#0f172a', outline: 'none',
              }}
            />
            {searchTerm && (
              <button onClick={clearSearch} style={{
                border: 'none', background: 'none', cursor: 'pointer',
                color: '#94a3b8', display: 'flex', padding: '0',
              }}>
                <FiX size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Category */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{
            display: 'block', marginBottom: '7px',
            fontSize: '11px', fontWeight: 700, color: '#64748b',
            textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>
            Category
          </label>
          <input
            id="category"
            type="text"
            value={category}
            onChange={handleCategoryChange}
            placeholder="frontend, backend…"
            style={{
              display: 'block', width: '100%',
              background: '#f8fafc',
              border: '1.5px solid #e2e8f0',
              borderRadius: '10px',
              padding: '9px 12px',
              fontSize: '13px',
              color: '#0f172a',
              outline: 'none',
              transition: 'border-color 150ms, box-shadow 150ms',
            }}
            onFocus={e => {
              e.target.style.borderColor = '#6366f1';
              e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)';
            }}
            onBlur={e => {
              e.target.style.borderColor = '#e2e8f0';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Tag */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{
            display: 'block', marginBottom: '7px',
            fontSize: '11px', fontWeight: 700, color: '#64748b',
            textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>
            Tag
          </label>
          <input
            id="tag"
            type="text"
            value={tag}
            onChange={handleTagChange}
            placeholder="react, api, auth…"
            style={{
              display: 'block', width: '100%',
              background: '#f8fafc',
              border: '1.5px solid #e2e8f0',
              borderRadius: '10px',
              padding: '9px 12px',
              fontSize: '13px',
              color: '#0f172a',
              outline: 'none',
              transition: 'border-color 150ms, box-shadow 150ms',
            }}
            onFocus={e => {
              e.target.style.borderColor = '#6366f1';
              e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)';
            }}
            onBlur={e => {
              e.target.style.borderColor = '#e2e8f0';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Favorites toggle */}
        <button
          onClick={() => onFavoritesToggle?.(!isFavoritesOnly)}
          style={{
            width: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            padding: '10px 16px',
            borderRadius: '10px',
            border: isFavoritesOnly ? 'none' : '1.5px solid #e2e8f0',
            background: isFavoritesOnly
              ? 'linear-gradient(135deg,#f43f5e,#fb7185)'
              : 'transparent',
            color: isFavoritesOnly ? '#fff' : '#64748b',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 200ms',
            boxShadow: isFavoritesOnly ? '0 4px 14px rgba(244,63,94,0.3)' : 'none',
          }}
        >
          {isFavoritesOnly ? <FaHeart size={13} /> : <FiHeart size={13} />}
          {isFavoritesOnly ? 'Showing Favorites' : 'Show Favorites'}
        </button>
      </div>
    </aside>
  );
};

export default FilterBar;
