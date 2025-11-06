import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import DocumentDisplay from './components/DocumentDisplay';
import ErrorMessage from './components/ErrorMessage';
import { searchDocuments, getAllDocuments } from './services/api';
import type { SearchResponse } from './types';

function App() {
  const [response, setResponse] = useState<SearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  // Load all documents
  const loadAllDocuments = async () => {
    setLoading(true);
    setSearched(false); 
    setError(null);
    
    try {
      const documents = await getAllDocuments();
      setResponse({
        success: true,
        query: '',
        total_found: documents.length,
        results: documents,
        processing_time: 0
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load documents';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Load all documents on initial render
  useEffect(() => {
    loadAllDocuments();
  }, []);

  // Handle search queries
  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const result = await searchDocuments(query);
      setResponse(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setResponse(null);
    } finally {
      setLoading(false);
    }
  };


// Handle closing error message
  const handleCloseError = () => {
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Error Toast */}
      {error && <ErrorMessage message={error} onClose={handleCloseError} />}

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            {/* Logo/Icon */}
            <svg
              className="h-10 w-10 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Legal Document Search
              </h1>
              <p className="text-sm text-gray-600">
                Search and analyze legal documents
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - flex-grow pushes footer down */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar 
            onSearch={handleSearch} 
            onLoadAll={loadAllDocuments}
            loading={loading} 
          />
        </div>

        {/* Results Section */}
        <DocumentDisplay 
          response={response} 
          loading={loading} 
          searched={searched}
        />
      </main>

      {/* Footer - stays at bottom */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            © 2025 Legal Document Search Portal. Built for Acme AI Ltd.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;