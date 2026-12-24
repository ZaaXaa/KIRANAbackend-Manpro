import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, MapPin, Sparkles, RotateCcw } from 'lucide-react';
import EventCard from '../components/EventCard';
import { CATEGORIES } from '../data/mockData';
import { searchEvents } from '../services/api';

export default function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'Semua');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    searchEvents({ q, category, location }).then((res) => {
      setResults(res.data);
      setLoading(false);
    });
  }, [q, category, location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = {};
    if (q.trim()) params.q = q.trim();
    if (category !== 'Semua') params.category = category;
    if (location.trim()) params.location = location.trim();
    setSearchParams(params);
  };

  const handleReset = () => {
    setQ('');
    setCategory('Semua');
    setLocation('');
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-600">
          <Sparkles className="h-3.5 w-3.5" /> Smart Search Event
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Katalog Event KIRANA</h1>
        <p className="mt-2 text-sm text-slate-600">
          Cari acara berdasarkan kata kunci, minat kategori, atau lokasi venue di Kabupaten ABC.
        </p>
      </div>

      {/* Filter Bar */}
      <form onSubmit={handleSubmit} className="card mt-6 grid gap-3 p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Kata kunci (mis. tari, kopi, gratis)..."
            className="input-field pl-10"
          />
        </div>
        <div className="relative sm:col-span-3">
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Lokasi (mis. Pantai)"
            className="input-field pl-10"
          />
        </div>
        <div className="sm:col-span-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary !px-3 sm:col-span-1"
          title="Reset filter"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </form>

      {/* Category Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">
        Menampilkan <span className="font-bold text-slate-900">{results.length}</span> event
      </p>

      {loading ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card h-80 animate-pulse bg-slate-200/60" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="card mt-6 p-12 text-center">
          <p className="text-base font-bold text-slate-900">Event tidak ditemukan</p>
          <p className="mt-1 text-sm text-slate-500">
            Coba gunakan kata kunci lain atau ubah filter kategori.
          </p>
          <button type="button" onClick={handleReset} className="btn-primary mt-4">
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((ev) => (
            <EventCard key={ev.id} event={ev} />
          ))}
        </div>
      )}
    </div>
  );
}
