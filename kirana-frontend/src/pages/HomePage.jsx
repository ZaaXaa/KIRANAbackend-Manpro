import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sparkles, Calendar, MapPin, ArrowRight, QrCode, BarChart3 } from 'lucide-react';
import EventCard from '../components/EventCard';
import { CATEGORIES } from '../data/mockData';
import { fetchEvents, fetchRecommendations } from '../services/api';

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [events, setEvents] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [interest, setInterest] = useState('Budaya & Seni');

  useEffect(() => {
    fetchEvents().then((res) => setEvents(res.data));
  }, []);

  useEffect(() => {
    fetchRecommendations(interest).then((res) => setRecommended(res.data));
  }, [interest]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (selectedCategory !== 'Semua') params.set('category', selectedCategory);
    navigate(`/events?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,124,15,0.22),transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-brand-100 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-accent-300" />
              Platform Event Pariwisata Berbasis Sistem Cerdas
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl sm:leading-tight">
              Temukan Ragam Acara Terbaik di Kabupaten ABC
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-100 sm:text-lg">
              Jelajahi kalender festival budaya, kuliner, konser, dan wisata alam. Pesan tiket
              digital dan check-in lebih cepat dengan QR Code.
            </p>
          </div>

          {/* Smart Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 grid max-w-4xl gap-3 rounded-2xl bg-white p-3 text-slate-900 shadow-2xl sm:grid-cols-12"
          >
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama event, kata kunci, atau lokasi..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <div className="sm:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-accent py-3 sm:col-span-2">
              Cari
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-brand-100">
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent-300" /> Kalender Terintegrasi
            </span>
            <span className="flex items-center gap-2">
              <QrCode className="h-4 w-4 text-accent-300" /> Check-in QR Code
            </span>
            <span className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-accent-300" /> Rekomendasi & Statistik
            </span>
          </div>
        </div>
      </section>

      {/* AI Recommendations Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-600">
              <Sparkles className="h-3.5 w-3.5" /> Rekomendasi Cerdas
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
              Event Pilihan Sesuai Minatmu
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.slice(1, 5).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setInterest(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  interest === cat
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommended.map((ev) => (
            <EventCard key={ev.id} event={ev} />
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="border-y border-slate-200/70 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Agenda Event Terbaru</h2>
              <p className="mt-1 text-sm text-slate-600">
                Daftar kegiatan pariwisata dan budaya mendatang di Kabupaten ABC.
              </p>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Lihat semua <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 6).map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card flex flex-col justify-between bg-gradient-to-br from-brand-50 to-white p-7">
            <div>
              <div className="inline-flex rounded-xl bg-brand-100 p-2.5 text-brand-700">
                <Calendar className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Kalender Event Terintegrasi</h3>
              <p className="mt-2 text-sm text-slate-600">
                Lihat seluruh jadwal kegiatan per bulan agar tidak melewatkan festival favorit di
                Kabupaten ABC.
              </p>
            </div>
            <Link to="/calendar" className="btn-primary mt-6 w-fit">
              Buka Kalender
            </Link>
          </div>

          <div className="card flex flex-col justify-between bg-gradient-to-br from-accent-50 to-white p-7">
            <div>
              <div className="inline-flex rounded-xl bg-accent-100 p-2.5 text-accent-700">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">Informasi Venue & Kapasitas</h3>
              <p className="mt-2 text-sm text-slate-600">
                Kenali lokasi penyelenggaraan, kapasitas ruangan, dan fasilitas pendukung setiap
                venue daerah.
              </p>
            </div>
            <Link to="/venues" className="btn-accent mt-6 w-fit">
              Jelajahi Venue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
