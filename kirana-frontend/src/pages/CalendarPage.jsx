import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, MapPin, ArrowRight, Search, RotateCcw } from 'lucide-react';
import { fetchEvents } from '../services/api';
import { CATEGORIES, formatDateID, formatRupiah } from '../data/mockData';

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    fetchEvents().then((res) => {
      const sorted = [...res.data].sort((a, b) => new Date(a.date) - new Date(b.date));
      setEvents(sorted);
    });
  }, []);

  const filtered = events.filter((ev) => {
    const matchCat = category === 'Semua' || ev.category === category;
    const matchDate = !selectedDate || String(ev.date || '').slice(0, 10) === selectedDate;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      (ev.title || '').toLowerCase().includes(q) ||
      (ev.location || '').toLowerCase().includes(q);
    return matchCat && matchDate && matchQ;
  });

  const grouped = filtered.reduce((acc, ev) => {
    const d = new Date(ev.date);
    const label = Number.isNaN(d.getTime())
      ? 'Jadwal Lainnya'
      : new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(d);
    if (!acc[label]) acc[label] = [];
    acc[label].push(ev);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600">
        <CalendarIcon className="h-4 w-4" /> Agenda Tahunan
      </div>
      <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Kalender Event Kabupaten ABC</h1>
      <p className="mt-2 text-sm text-slate-600">
        Ringkasan jadwal seluruh kegiatan pariwisata, budaya, dan ekonomi kreatif secara kronologis.
      </p>

      {/* Search & Filter */}
      <div className="card mt-6 grid gap-3 p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama event atau lokasi..."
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
        <div className="sm:col-span-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="input-field"
            title="Filter berdasarkan tanggal"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setQuery('');
            setCategory('Semua');
            setSelectedDate('');
          }}
          className="btn-secondary !px-3 sm:col-span-1"
          title="Reset filter"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-8 space-y-10">
        {Object.keys(grouped).length === 0 ? (
          <div className="card p-10 text-center text-sm text-slate-500">
            Tidak ada jadwal event yang sesuai dengan filter.
          </div>
        ) : (
          Object.entries(grouped).map(([month, items]) => (
            <section key={month}>
              <h2 className="mb-4 inline-flex rounded-full bg-brand-50 px-4 py-1.5 text-sm font-bold text-brand-700">
                {month}
              </h2>
              <div className="space-y-3">
                {items.map((ev) => (
                  <Link
                    key={ev.id}
                    to={`/events/${ev.id}`}
                    className="card flex flex-col justify-between gap-4 p-5 transition hover:border-brand-300 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-600 text-white">
                        <span className="text-lg font-extrabold leading-none">
                          {Number.isNaN(new Date(ev.date).getTime()) ? '—' : new Date(ev.date).getDate()}
                        </span>
                        <span className="mt-0.5 text-[10px] font-semibold uppercase">
                          {Number.isNaN(new Date(ev.date).getTime())
                            ? 'TBA'
                            : new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(new Date(ev.date))}
                        </span>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wide text-accent-600">
                          {ev.category}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{ev.title}</h3>
                        <p className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span>{formatDateID(ev.date)}</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" /> {ev.location}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                        {formatRupiah(ev.price)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-brand-600" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
