import React from 'react';
import { FiPlus, FiX } from 'react-icons/fi';

const LANGUAGES = ['javascript', 'python', 'java', 'cpp', 'css', 'html', 'sql', 'typescript', 'jsx', 'json'];

const FieldLabel = ({ children }) => (
  <label style={{
    display: 'block', marginBottom: '7px',
    fontSize: '11px', fontWeight: 700, color: '#64748b',
    textTransform: 'uppercase', letterSpacing: '0.08em',
  }}>
    {children}
  </label>
);

const inputStyle = (hasError = false, extra = {}) => ({
  display: 'block',
  width: '100%',
  background: '#f8fafc',
  border: `1.5px solid ${hasError ? '#f87171' : '#e2e8f0'}`,
  borderRadius: '10px',
  padding: '11px 14px',
  fontSize: '14px',
  color: '#0f172a',
  outline: 'none',
  fontFamily: 'inherit',
  transition: 'border-color 150ms, box-shadow 150ms',
  ...extra,
});

const SnippetForm = ({ values, errors, handleChange, handleTagAdd, handleTagRemove, onSubmit, isLoading = false }) => {
  const [tagInput, setTagInput] = React.useState('');

  const handleAddTag = () => {
    if (tagInput.trim()) {
      handleTagAdd(tagInput.trim());
      setTagInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleAddTag(); }
  };

  const focusStyle = (el) => {
    el.style.borderColor = '#6366f1';
    el.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.12)';
    el.style.background = '#fff';
  };
  const blurStyle = (el, hasError) => {
    el.style.borderColor = hasError ? '#f87171' : '#e2e8f0';
    el.style.boxShadow = 'none';
    el.style.background = '#f8fafc';
  };

  return (
    <form onSubmit={onSubmit} style={{
      background: '#fff',
      borderRadius: '16px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden',
    }}>
      {/* Form header stripe */}
      <div style={{
        background: 'linear-gradient(135deg,#0f172a,#1e293b)',
        padding: '20px 28px',
        borderBottom: '1px solid #e2e8f0',
      }}>
        <h2 style={{ color: '#f8fafc', fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em' }}>
          Snippet Details
        </h2>
        <p style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>
          Fill in the fields below to save your code snippet.
        </p>
      </div>

      <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '22px' }}>

        {/* Title */}
        <div>
          <FieldLabel>Title *</FieldLabel>
          <input
            type="text" id="title" name="title"
            value={values.title} onChange={handleChange}
            placeholder="Short and clear title"
            style={inputStyle(!!errors.title)}
            onFocus={e => focusStyle(e.target)}
            onBlur={e => blurStyle(e.target, !!errors.title)}
          />
          {errors.title && <p style={{ marginTop: '5px', fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>{errors.title}</p>}
        </div>

        {/* Language + Category */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <FieldLabel>Language *</FieldLabel>
            <select
              id="language" name="language"
              value={values.language} onChange={handleChange}
              style={{ ...inputStyle(), cursor: 'pointer', appearance: 'none' }}
              onFocus={e => focusStyle(e.target)}
              onBlur={e => blurStyle(e.target, false)}
            >
              {LANGUAGES.map(l => (
                <option key={l} value={l}>{l.charAt(0).toUpperCase() + l.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel>Category *</FieldLabel>
            <input
              type="text" id="category" name="category"
              value={values.category} onChange={handleChange}
              placeholder="frontend, backend…"
              style={inputStyle(!!errors.category)}
              onFocus={e => focusStyle(e.target)}
              onBlur={e => blurStyle(e.target, !!errors.category)}
            />
            {errors.category && <p style={{ marginTop: '5px', fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>{errors.category}</p>}
          </div>
        </div>

        {/* Code */}
        <div>
          <FieldLabel>Code *</FieldLabel>
          <textarea
            id="code" name="code"
            value={values.code} onChange={handleChange}
            placeholder="Paste your code here…"
            rows={13}
            style={{
              ...inputStyle(!!errors.code, {
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                fontSize: '13px',
                lineHeight: '1.65',
                resize: 'vertical',
              }),
            }}
            onFocus={e => focusStyle(e.target)}
            onBlur={e => blurStyle(e.target, !!errors.code)}
          />
          {errors.code && <p style={{ marginTop: '5px', fontSize: '12px', color: '#ef4444', fontWeight: 500 }}>{errors.code}</p>}
        </div>

        {/* Description */}
        <div>
          <FieldLabel>Description</FieldLabel>
          <textarea
            id="description" name="description"
            value={values.description} onChange={handleChange}
            placeholder="What problem does this snippet solve?"
            rows={3}
            style={{ ...inputStyle(false, { resize: 'vertical', fontSize: '13px' }) }}
            onFocus={e => focusStyle(e.target)}
            onBlur={e => blurStyle(e.target, false)}
          />
        </div>

        {/* Tags */}
        <div>
          <FieldLabel>Tags</FieldLabel>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input
              type="text"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type & press Enter"
              style={{ ...inputStyle(), flex: 1 }}
              onFocus={e => focusStyle(e.target)}
              onBlur={e => blurStyle(e.target, false)}
            />
            <button
              type="button"
              onClick={handleAddTag}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: '#0f172a', color: '#fff',
                border: 'none', borderRadius: '10px',
                padding: '11px 18px', fontSize: '13px', fontWeight: 600,
                cursor: 'pointer', flexShrink: 0,
                transition: 'background 150ms',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#1e293b'}
              onMouseLeave={e => e.currentTarget.style.background = '#0f172a'}
            >
              <FiPlus size={14} /> Add
            </button>
          </div>
          {values.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {values.tags.map(tag => (
                <span key={tag} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: '#eef2ff', color: '#4338ca',
                  border: '1px solid #c7d2fe',
                  borderRadius: '999px', padding: '4px 12px',
                  fontSize: '12px', fontWeight: 600,
                }}>
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleTagRemove(tag)}
                    style={{
                      border: 'none', background: 'none', cursor: 'pointer',
                      color: '#818cf8', display: 'flex', padding: 0,
                      transition: 'color 150ms',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#4338ca'}
                    onMouseLeave={e => e.currentTarget.style.color = '#818cf8'}
                  >
                    <FiX size={11} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
            color: '#fff', fontWeight: 700, fontSize: '14px',
            padding: '14px',
            borderRadius: '10px',
            border: 'none',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            opacity: isLoading ? 0.65 : 1,
            boxShadow: '0 4px 14px rgba(99,102,241,0.35)',
            transition: 'opacity 150ms, transform 150ms',
          }}
          onMouseEnter={e => { if (!isLoading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          {isLoading ? (
            <span style={{
              width: '16px', height: '16px', borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.4)', borderTopColor: '#fff',
              display: 'inline-block', animation: 'spin-slow 0.7s linear infinite',
            }} />
          ) : null}
          {isLoading ? 'Creating…' : 'Create Snippet'}
        </button>
      </div>
    </form>
  );
};

export default SnippetForm;
