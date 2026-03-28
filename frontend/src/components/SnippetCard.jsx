import React, { useState } from 'react';
import { FiCopy, FiTrash2, FiHeart, FiCheck } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const LANG_COLORS = {
  javascript: { bg: '#fef3c7', color: '#92400e', dot: '#f59e0b' },
  python: { bg: '#dbeafe', color: '#1e40af', dot: '#3b82f6' },
  java: { bg: '#fee2e2', color: '#991b1b', dot: '#ef4444' },
  typescript: { bg: '#ede9fe', color: '#5b21b6', dot: '#8b5cf6' },
  cpp: { bg: '#ecfdf5', color: '#065f46', dot: '#10b981' },
  css: { bg: '#fce7f3', color: '#9d174d', dot: '#ec4899' },
  html: { bg: '#fff7ed', color: '#c2410c', dot: '#f97316' },
  sql: { bg: '#f0fdf4', color: '#166534', dot: '#22c55e' },
  jsx: { bg: '#e0f2fe', color: '#075985', dot: '#0ea5e9' },
  json: { bg: '#f0fdfa', color: '#115e59', dot: '#14b8a6' },
};

const getLangStyle = (lang = '') => LANG_COLORS[lang.toLowerCase()] || { bg: '#f1f5f9', color: '#475569', dot: '#94a3b8' };

const SnippetCard = ({ snippet, onDelete, onFavorite, isFavorited = false }) => {
  const [copied, setCopied] = useState(false);
  const langStyle = getLangStyle(snippet.language);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { }
  };

  return (
    <article style={{
      background: '#fff',
      borderRadius: '14px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.05)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 200ms ease, box-shadow 200ms ease',
    }}
      className="card-hover"
    >
      {/* Card Header */}
      <div style={{
        padding: '18px 20px 16px',
        borderBottom: '1px solid #f1f5f9',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle glow blob */}
        <div style={{
          position: 'absolute', top: '-20px', right: '-20px',
          width: '100px', height: '100px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', position: 'relative' }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{
              fontSize: '15px',
              fontWeight: 700,
              color: '#f8fafc',
              letterSpacing: '-0.01em',
              marginBottom: '10px',
              lineHeight: 1.3,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {snippet.title}
            </h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {/* Language badge */}
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                background: langStyle.bg, color: langStyle.color,
                borderRadius: '999px', padding: '3px 10px',
                fontSize: '11px', fontWeight: 700, letterSpacing: '0.03em',
                textTransform: 'uppercase',
              }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: langStyle.dot, flexShrink: 0 }} />
                {snippet.language}
              </span>
              {/* Category badge */}
              <span style={{
                display: 'inline-flex', alignItems: 'center',
                background: 'rgba(255,255,255,0.1)', color: '#cbd5e1',
                borderRadius: '999px', padding: '3px 10px',
                fontSize: '11px', fontWeight: 600, letterSpacing: '0.02em',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                {snippet.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      {snippet.description && (
        <div style={{ padding: '12px 20px 4px' }}>
          <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6 }}>
            {snippet.description}
          </p>
        </div>
      )}

      {/* Code Block */}
      <div style={{ background: '#f8fafc', borderTop: snippet.description ? '1px solid #f1f5f9' : 'none', padding: '16px' }}>
        <div style={{
          background: '#1e1e1e', // vscDarkPlus bg
          borderRadius: '10px',
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{
            overflow: 'auto',
            maxHeight: '260px',
            padding: '16px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#475569 transparent',
          }}>
            <SyntaxHighlighter
              language={snippet.language}
              style={vscDarkPlus}
              customStyle={{
                margin: 0,
                padding: 0,
                background: 'transparent',
                fontSize: '13.5px',
                lineHeight: '1.65',
                overflow: 'visible',
              }}
              showLineNumbers={false}
              wrapLongLines={false}
            >
              {snippet.code}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>

      {/* Tags */}
      {snippet.tags && snippet.tags.length > 0 && (
        <div style={{ padding: '10px 20px', display: 'flex', flexWrap: 'wrap', gap: '6px', borderTop: '1px solid #f1f5f9' }}>
          {snippet.tags.map(tag => (
            <span key={tag} style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: '#eef2ff',
              color: '#4338ca',
              border: '1px solid #c7d2fe',
              borderRadius: '999px',
              padding: '2px 9px',
              fontSize: '11px',
              fontWeight: 600,
            }}>
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '8px',
        padding: '12px 20px',
        borderTop: '1px solid #f1f5f9',
        background: '#fafafa',
      }}>
        {/* Copy */}
        <button
          onClick={handleCopy}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: copied ? '#10b981' : '#0f172a',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            padding: '7px 14px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'background 200ms, transform 150ms',
            transform: copied ? 'scale(0.97)' : 'scale(1)',
          }}
        >
          {copied ? <FiCheck size={13} /> : <FiCopy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>

        {/* Favorite */}
        <button
          onClick={() => onFavorite?.(snippet._id)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: isFavorited ? '#fef2f2' : 'transparent',
            color: isFavorited ? '#ef4444' : '#94a3b8',
            border: `1.5px solid ${isFavorited ? '#fecaca' : '#e2e8f0'}`,
            borderRadius: '8px',
            padding: '7px 12px',
            fontSize: '12px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 150ms',
          }}
        >
          {isFavorited ? <FaHeart size={12} /> : <FiHeart size={12} />}
        </button>

        {/* Delete */}
        <button
          onClick={() => onDelete?.(snippet._id)}
          style={{
            display: 'inline-flex', alignItems: 'center',
            background: 'transparent',
            color: '#94a3b8',
            border: '1.5px solid #e2e8f0',
            borderRadius: '8px',
            padding: '7px 12px',
            cursor: 'pointer',
            transition: 'all 150ms',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#fef2f2';
            e.currentTarget.style.color = '#ef4444';
            e.currentTarget.style.borderColor = '#fecaca';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#94a3b8';
            e.currentTarget.style.borderColor = '#e2e8f0';
          }}
        >
          <FiTrash2 size={13} />
        </button>
      </div>
    </article>
  );
};

export default SnippetCard;
