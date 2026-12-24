import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ticket, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';
import QRCodeDisplay from '../components/QRCodeDisplay';
import { fetchMyBookings } from '../services/api';
import { formatDateID, formatRupiah } from '../data/mockData';

export default function MyBookingsPage() {
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const bookedTitle = location.state?.booked;

  useEffect(() => {
    fetchMyBookings().then((res) => {
      setBookings(res.data || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600">
        <Ticket className="h-4 w-4" /> E-Tiket Digital
      </div>
      <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Tiket Saya</h1>
      <p className="mt-2 text-sm text-slate-600">
        Tunjukkan QR Code di bawah ini kepada petugas saat melakukan check-in di lokasi event.
      </p>

      {bookedTitle && (
        <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          Pendaftaran untuk <strong>{bookedTitle}</strong> berhasil! E-tiket Anda sudah siap.
        </div>
      )}

      {loading ? (
        <div className="mt-8 space-y-4">
          <div className="card h-44 animate-pulse bg-slate-200/60" />
        </div>
      ) : bookings.length === 0 ? (
        <div className="card mt-8 p-12 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-brand-400" />
          <p className="mt-3 text-base font-bold text-slate-900">Belum ada tiket aktif</p>
          <p className="mt-1 text-sm text-slate-500">
            Jelajahi katalog event Kabupaten ABC dan daftar sekarang.
          </p>
          <Link to="/events" className="btn-primary mt-5">
            Jelajahi Event
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="card flex flex-col items-center justify-between gap-6 p-6 sm:flex-row"
            >
              <div className="flex-1 space-y-2 text-center sm:text-left">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                    b.checkedIn
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-brand-50 text-brand-700'
                  }`}
                >
                  {b.checkedIn ? 'SUDAH CHECK-IN' : b.status || 'TERKONFIRMASI'}
                </span>
                <h2 className="text-xl font-bold text-slate-900">{b.eventTitle}</h2>
                <p className="text-sm font-medium text-slate-700">
                  Peserta: {b.attendeeName} ({b.quantity} tiket)
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-1 text-xs text-slate-500 sm:justify-start">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-brand-600" />
                    {formatDateID(b.eventDate)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent-500" />
                    {b.location}
                  </span>
                </div>
                <p className="pt-1 text-sm font-bold text-brand-700">
                  Total: {formatRupiah(b.totalPrice)}
                </p>
              </div>

              <div className="shrink-0">
                {b.qrDataUrl ? (
                  <div className="inline-flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3">
                    <img
                      src={b.qrDataUrl}
                      alt={`QR ${b.qrCode}`}
                      className="h-32 w-32 object-contain"
                    />
                    <span className="mt-2 font-mono text-[11px] font-bold tracking-wider text-slate-700">
                      {b.qrCode}
                    </span>
                  </div>
                ) : (
                  <QRCodeDisplay value={b.qrCode} size={112} />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
