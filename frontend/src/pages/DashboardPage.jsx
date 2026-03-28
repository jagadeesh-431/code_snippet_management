import React, { useState, useEffect, useCallback } from 'react';
import SnippetCard from '../components/SnippetCard';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import * as snippetService from '../utils/snippetService';
import { FiCode, FiAlertCircle } from 'react-icons/fi';

/* ── Skeleton card ── */
const SkeletonCard = () => (
  <div style={{
    background: '#fff', borderRadius: '14px', border: '1px solid #e2e8f0',
    overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  }}>
    <div style={{ height: '90px', background: 'linear-gradient(135deg,#0f172a,#1e293b)' }} />
    <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div className="skeleton" style={{ height: '14px', width: '70%' }} />
      <div className="skeleton" style={{ height: '14px', width: '45%' }} />
      <div className="skeleton" style={{ height: '80px', borderRadius: '10px' }} />
    </div>
  </div>
);

const DashboardPage = () => {
  const [snippets, setSnippets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isFavoritesOnly, setIsFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState(new Set());

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const fetchSnippets = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      let response;

      if (isFavoritesOnly) {
        response = await snippetService.getFavoriteSnippets();
        setSnippets(response.data.data);
        setTotalPages(1);
      } else {
        const params = { page: currentPage, limit: 10 };
        if (selectedCategory) params.category = selectedCategory;
        if (selectedTag) params.tag = selectedTag;

        response = await snippetService.getAllSnippets(params);
        setSnippets(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      }

      const favorited = new Set(
        response.data.data
          .filter(s => s.favoritedBy?.length > 0)
          .map(s => s._id)
      );
      setFavoriteIds(favorited);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch snippets');
    } finally {
      setIsLoading(false);
    }
  }, [isFavoritesOnly, currentPage, selectedCategory, selectedTag]);

  useEffect(() => { fetchSnippets(); }, [fetchSnippets]);

  const handleSearch = term => { setSearchTerm(term); setCurrentPage(1); };
  const handleCategoryChange = cat => { setSelectedCategory(cat); setCurrentPage(1); };
  const handleTagChange = tag => { setSelectedTag(tag); setCurrentPage(1); };
  const handleFavoritesToggle = isFavs => { setIsFavoritesOnly(isFavs); setCurrentPage(1); };

  const handleDeleteSnippet = async (id) => {
    if (confirm('Delete this snippet?')) {
      try {
        await snippetService.deleteSnippet(id);
        setSnippets(prev => prev.filter(s => s._id !== id));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete snippet');
      }
    }
  };

  const handleToggleFavorite = async (id) => {
    try {
      await snippetService.toggleFavorite(id);
      setFavoriteIds(prev => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id); else next.add(id);
        return next;
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to toggle favorite');
    }
  };

  const displaySnippets = searchTerm
    ? snippets.filter(s =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    : snippets;

  return (
    <div style={{ minHeight: 'calc(100vh - 60px)', background: '#f1f5f9', padding: '28px 0 48px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>

        {/* Page hero */}
        <div className="fade-up" style={{
          background: 'linear-gradient(135deg,#0f172a 0%,#1e293b 100%)',
          borderRadius: '16px',
          padding: '28px 32px',
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Decorative blobs */}
          <div style={{
            position: 'absolute', top: '-40px', right: '-40px',
            width: '200px', height: '200px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.25), transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: '-50px', left: '30%',
            width: '180px', height: '180px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', position: 'relative' }}>
            <div>
              <p style={{ fontSize: '11px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '6px' }}>
                Workspace
              </p>
              <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                My Snippets
              </h1>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>
                Organize, search, and reuse your code with confidence.
              </p>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              padding: '8px 16px',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <FiCode style={{ color: '#818cf8', fontSize: '16px' }} />
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc' }}>
                {displaySnippets.length}
              </span>
              <span style={{ fontSize: '13px', color: '#94a3b8' }}>snippets</span>
            </div>
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div className="fade-up" style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: '#fef2f2', border: '1px solid #fecaca',
            borderRadius: '12px', padding: '12px 16px',
            marginBottom: '20px',
            color: '#dc2626', fontSize: '13px', fontWeight: 500,
          }}>
            <FiAlertCircle style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}

        {/* Layout: sidebar + main */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '260px 1fr',
          gap: '20px',
          alignItems: 'start',
        }}>
          {/* Sidebar */}
          <div>
            <FilterBar
              onSearch={handleSearch}
              onCategoryChange={handleCategoryChange}
              onTagChange={handleTagChange}
              onFavoritesToggle={handleFavoritesToggle}
              isFavoritesOnly={isFavoritesOnly}
            />
          </div>

          {/* Snippets area */}
          <div>
            {isLoading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '16px' }}>
                {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
              </div>
            ) : displaySnippets.length === 0 ? (
              <div className="fade-up" style={{
                background: '#fff', borderRadius: '14px',
                border: '1px solid #e2e8f0',
                padding: '60px 32px', textAlign: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}>
                <div style={{
                  width: '56px', height: '56px', borderRadius: '16px',
                  background: 'linear-gradient(135deg,#eef2ff,#dbeafe)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px', fontSize: '22px', color: '#6366f1',
                }}>
                  <FiCode />
                </div>
                <p style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                  No snippets found
                </p>
                <p style={{ fontSize: '13px', color: '#64748b' }}>
                  Try different filters or create a new snippet.
                </p>
              </div>
            ) : (
              <>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                  gap: '16px',
                }}>
                  {displaySnippets.map((snippet, i) => (
                    <div key={snippet._id} className="fade-up" style={{ animationDelay: `${i * 40}ms` }}>
                      <SnippetCard
                        snippet={snippet}
                        onDelete={handleDeleteSnippet}
                        onFavorite={handleToggleFavorite}
                        isFavorited={favoriteIds.has(snippet._id)}
                      />
                    </div>
                  ))}
                </div>

                {!isFavoritesOnly && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
