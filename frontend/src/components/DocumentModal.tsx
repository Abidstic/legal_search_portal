import React from 'react';
import type { DocumentResult } from '../types';

interface DocumentModalProps {
  document: DocumentResult;
  onClose: () => void;
}

const DocumentModal: React.FC<DocumentModalProps> = ({ document, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{document.title}</h2>
              <div className="flex gap-2 flex-wrap">
                <span className="inline-block bg-white/20 text-white text-xs px-3 py-1 rounded">
                  {document.type}
                </span>
                <span className="inline-block bg-white/20 text-white text-xs px-3 py-1 rounded">
                  ID: {document.id}
                </span>
                <span className="inline-block bg-white/20 text-white text-xs px-3 py-1 rounded">
                  {document.date}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="ml-4 text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Close modal"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body*/}
        <div className="overflow-y-auto flex-1 p-6">
          {/* Documents list*/}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Document Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">Date</p>
                <p className="text-sm text-gray-800 font-medium">{document.date}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Document Type</p>
                <p className="text-sm text-gray-800 font-medium">{document.type}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-gray-500 mb-1">Parties Involved</p>
                <p className="text-sm text-gray-800 font-medium">{document.parties.join(', ')}</p>
              </div>
              {document.relevance_score < 1 && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Relevance Score</p>
                  <p className="text-sm text-gray-800 font-medium">
                    {(document.relevance_score * 100).toFixed(0)}%
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Summary</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{document.summary}</p>
          </div>

          {/* Full Content */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Full Document Content</h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
                {document.content}
              </pre>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 border-t border-gray-200 p-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Print
          </button>
        </div>
      </div>
    </div>
  );
};

export default DocumentModal;