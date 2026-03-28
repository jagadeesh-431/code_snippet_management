import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SnippetForm from '../components/SnippetForm';
import { useSnippetForm } from '../hooks/useSnippetForm';
import * as snippetService from '../utils/snippetService';
import { FiAlertCircle } from 'react-icons/fi';

const CreateSnippetPage = () => {
  const form = useSnippetForm();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.validate()) return;

    setIsLoading(true);
    try {
      const snippetData = {
        title: form.values.title,
        code: form.values.code,
        language: form.values.language,
        category: form.values.category,
        tags: form.values.tags,
        description: form.values.description,
      };
      await snippetService.createSnippet(snippetData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create snippet');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', background: '#f1f5f9', padding: '28px 0 48px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>

        {/* Page hero */}
        <div className="fade-up" style={{
          background: 'linear-gradient(135deg,#0f172a 0%,#1e293b 100%)',
          borderRadius: '16px',
          padding: '24px 32px',
          marginBottom: '24px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: '-40px', right: '-40px',
            width: '180px', height: '180px', borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(99,102,241,0.25),transparent 70%)',
            pointerEvents: 'none',
          }} />
          <p style={{ fontSize: '11px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '6px', position: 'relative' }}>
            Compose
          </p>
          <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.03em', position: 'relative' }}>
            Create New Snippet
          </h1>
          <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px', position: 'relative' }}>
            Store clean, documented code blocks for faster delivery.
          </p>
        </div>

        {error && (
          <div className="fade-up" style={{
            display: 'flex', alignItems: 'flex-start', gap: '10px',
            background: '#fef2f2', border: '1px solid #fecaca',
            borderRadius: '12px', padding: '12px 16px',
            marginBottom: '20px',
            color: '#dc2626', fontSize: '13px', fontWeight: 500,
          }}>
            <FiAlertCircle style={{ flexShrink: 0, marginTop: '1px' }} />
            {error}
          </div>
        )}

        <div className="fade-up anim-delay-100">
          <SnippetForm
            values={form.values}
            errors={form.errors}
            handleChange={form.handleChange}
            handleTagAdd={form.handleTagAdd}
            handleTagRemove={form.handleTagRemove}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateSnippetPage;
