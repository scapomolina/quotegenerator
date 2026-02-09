'use client';

import { useState, useEffect } from 'react';

interface Quote {
  text: string;
  author?: string;
}

export default function Home() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/quote');
      if (!response.ok) {
        throw new Error('Error al obtener el código');
      }
      const data = await response.json();
      setQuote(data);
    } catch (err) {
      setError('No se pudo cargar el código. Intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8">
            Código Motivacional
          </h1>
          
          <div className="min-h-[200px] flex items-center justify-center mb-8">
            {loading ? (
              <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800 mb-4"></div>
                <p className="text-gray-600">Cargando...</p>
              </div>
            ) : error ? (
              <div className="text-center">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                  onClick={fetchQuote}
                  className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Reintentar
                </button>
              </div>
            ) : quote ? (
              <div className="text-center">
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-4">
                  "{quote.text}"
                </p>
                {quote.author && (
                  <p className="text-gray-500 italic">— {quote.author}</p>
                )}
              </div>
            ) : null}
          </div>

          <div className="flex justify-center">
            <button
              onClick={fetchQuote}
              disabled={loading}
              className="px-8 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Nuevo Código
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
