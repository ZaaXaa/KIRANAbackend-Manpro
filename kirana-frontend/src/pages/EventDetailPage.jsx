import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, Users, CheckCircle2, Ticket } from 'lucide-react';
import { formatDateID, formatRupiah } from '../data/mockData';
import { createBooking, fetchEventById } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [attendeeName, setAttendeeName] = useState(user?.name || '');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    fetchEventById(id).then((res) => setEvent(res.data));
  }, [id]);

  useEffect(() => {
    if (user?.name && !attendeeName) setAttendeeName(user.name);
  }, [user, attendeeName]);

  if (!event) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="card h-96 animate-pulse bg-slate-200/60" />
      </div>
    );
  }

  const remaining = Math.max(0, (event.quota || 0) - (event.registered || 0));
  const total = (event.price || 0) * quantity;

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!attendeeName.trim()) {
      setFeedback('Mohon isi nama lengkap peserta.');
      return;
    }
    setSubmitting(true);
    setFeedback('');
    const res = await createBooking({
      event_id: event.id,
      quantity,
    });
    setSubmitting(false);
    if (!res.ok) {
      setFeedback(res.error || 'Gagal memesan tiket. Pastikan Anda sudah login.');
      return;
    }
    navigate('/my-bookings', { state: { booked: event.title } });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/events"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Katalog
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl bg-slate-200 shadow-sm">
            <img
              src={
                event.image ||
                event.image_url ||
                'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80'
              }
              alt={event.title}
              onError={(e) => {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80';
              }}
              className="h-64 w-full object-cover sm:h-96"
            />
          </div>

          <div className="mt-6">
            <span className="inline-block rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold text-brand-700">
              {event.category}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {event.title}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Penyelenggara: {event.organizer}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="card flex items-center gap-3 p-4">
                <Calendar className="h-5 w-5 text-brand-600" />
                <div>
                  <p className="text-xs text-slate-500">Tanggal</p>
                  <p className="text-sm font-semibold text-slate-900">{formatDateID(event.date)}</p>
                </div>
              </div>
              <div className="card flex items-center gap-3 p-4">
                <Clock className="h-5 w-5 text-brand-600" />
                <div>
                  <p className="text-xs text-slate-500">Waktu</p>
                  <p className="text-sm font-semibold text-slate-900">{event.time}</p>
                </div>
              </div>
              <div className="card flex items-center gap-3 p-4">
                <MapPin className="h-5 w-5 text-accent-500" />
                <div>
                  <p className="text-xs text-slate-500">Venue</p>
                  <p className="text-sm font-semibold text-slate-900">{event.location}</p>
                </div>
              </div>
              <div className="card flex items-center gap-3 p-4">
                <Users className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-xs text-slate-500">Sisa Kuota</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {remaining} / {event.quota} peserta
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-bold text-slate-900">Tentang Acara</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{event.description}</p>
            </div>

            {event.highlights?.length > 0 && (
              <div className="mt-6">
                <h2 className="text-lg font-bold text-slate-900">Highlight Kegiatan</h2>
                <ul className="mt-3 space-y-2">
                  {event.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Booking Card */}
        <div>
          <form onSubmit={handleBooking} className="card sticky top-24 p-6">
            <div className="flex items-center gap-2 text-brand-700">
              <Ticket className="h-5 w-5" />
              <h2 className="text-lg font-bold text-slate-900">Pesan Tiket Digital</h2>
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Harga per tiket</p>
              <p className="text-2xl font-extrabold text-slate-900">{formatRupiah(event.price)}</p>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Nama Lengkap Peserta
                </label>
                <input
                  type="text"
                  value={attendeeName}
                  onChange={(e) => setAttendeeName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Jumlah Tiket
                </label>
                <input
                  type="number"
                  min={1}
                  max={Math.min(5, remaining || 1)}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="input-field"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
              <span className="font-medium text-slate-600">Total Pembayaran</span>
              <span className="text-lg font-extrabold text-brand-700">{formatRupiah(total)}</span>
            </div>

            {feedback && (
              <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                {feedback}
              </p>
            )}

            <button type="submit" disabled={submitting} className="btn-accent mt-5 w-full py-3">
              {submitting ? 'Memproses...' : 'Daftar & Dapatkan QR Code'}
            </button>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              E-tiket & QR Code langsung tersedia di halaman Tiket Saya.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
