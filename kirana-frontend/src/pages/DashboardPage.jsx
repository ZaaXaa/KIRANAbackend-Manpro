import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Users,
  Calendar,
  QrCode,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Plus,
  Pencil,
  Trash2,
  X,
  Camera,
} from 'lucide-react';
import QRScanner from '../components/QRScanner';
import {
  fetchDashboardStats,
  fetchEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  submitCheckIn,
} from '../services/api';
import { CATEGORIES, formatDateID } from '../data/mockData';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [dataSource, setDataSource] = useState('demo');
  const [qrInput, setQrInput] = useState('');
  const [checkInResult, setCheckInResult] = useState(null);
  const [checking, setChecking] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: '',
    category: 'Budaya & Seni',
    start_date: '2027-06-20T09:00',
    end_date: '2027-06-20T17:00',
    location: 'Alun-Alun Kabupaten ABC',
    price: 0,
    quota: 200,
    image_url: '',
    description: '',
  });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const loadData = () => {
    fetchDashboardStats().then((res) => {
      setStats(res.data);
      setDataSource(res.source);
    });
    fetchEvents().then((res) => setEvents(res.data || []));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCheckIn = async (e) => {
    e.preventDefault();
    if (!qrInput.trim()) return;
    setChecking(true);
    const res = await submitCheckIn(qrInput.trim());
    setCheckInResult(res.data);
    setChecking(false);
    setQrInput('');
    loadData();
  };

  const handleEditEvent = (ev) => {
    setEditingId(ev.id);
    setFormError('');
    setFormSuccess('');
    const toLocalInput = (val, fallback) => {
      if (!val) return fallback;
      const d = new Date(val);
      if (Number.isNaN(d.getTime())) return fallback;
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };
    setForm({
      title: ev.title || '',
      category: ev.category || 'Budaya & Seni',
      start_date: toLocalInput(ev.start_date || ev.date, '2027-06-20T09:00'),
      end_date: toLocalInput(ev.end_date || ev.start_date || ev.date, '2027-06-20T17:00'),
      location: ev.location || 'Alun-Alun Kabupaten ABC',
      price: ev.price ?? 0,
      quota: ev.quota ?? 200,
      image_url: ev.image_url || ev.image || '',
      description: ev.description || '',
    });
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError('');
    setFormSuccess('');
    const payload = {
      ...form,
      price: Number(form.price) || 0,
      quota: Number(form.quota) || 100,
    };
    const res = editingId
      ? await updateEvent(editingId, payload)
      : await createEvent(payload);
    setSaving(false);
    if (res.ok === false) {
      setFormError(res.error);
      return;
    }
    if (editingId) {
      setEvents((prev) => prev.map((ev) => (ev.id === editingId ? { ...ev, ...res.data } : ev)));
      setFormSuccess('Event berhasil diperbarui.');
    } else {
      setEvents((prev) => [res.data, ...prev]);
      setFormSuccess(
        res.source === 'api'
          ? 'Event berhasil disimpan ke database.'
          : 'Event ditambahkan (mode demo).'
      );
    }
    setEditingId(null);
    setShowAddForm(false);
    setForm({
      title: '',
      category: 'Budaya & Seni',
      start_date: '2027-06-20T09:00',
      end_date: '2027-06-20T17:00',
      location: 'Alun-Alun Kabupaten ABC',
      price: 0,
      quota: 200,
      image_url: '',
      description: '',
    });
  };

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDeleteEvent = async (ev) => {
    if (!window.confirm(`Yakin ingin menghapus event "${ev.title}"?`)) return;
    const res = await deleteEvent(ev.id);
    if (res.ok === false) {
      showToast(res.error || 'Gagal menghapus event.', 'error');
      return;
    }
    setEvents((prev) => prev.filter((item) => item.id !== ev.id));
    showToast('Event berhasil dihapus.');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white'
              : 'bg-emerald-600 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}
          {toast.message}
        </div>
      )}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-600">
            <BarChart3 className="h-4 w-4" /> Panel Admin & Penyelenggara
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Dashboard & Statistik KIRANA
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Kelola event, pantau pengelompokan peserta (AI sederhana), dan validasi QR check-in.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              dataSource === 'api'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {dataSource === 'api' ? 'Terhubung ke Backend' : 'Mode Demo (Backend Offline)'}
          </span>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="btn-primary !py-2"
          >
            {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {showAddForm ? 'Tutup Form' : 'Tambah Event'}
          </button>
        </div>
      </div>

      {/* Add Event Form */}
      {showAddForm && (
        <form onSubmit={handleCreateEvent} className="card mt-6 grid gap-4 p-6 sm:grid-cols-2">
          <h2 className="text-lg font-bold text-slate-900 sm:col-span-2">Buat Event Baru</h2>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Judul Event</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Contoh: Festival Seni Daerah ABC 2027"
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Kategori</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="input-field"
            >
              {CATEGORIES.slice(1).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Lokasi / Venue</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Mulai (Tanggal & Jam)
            </label>
            <input
              type="datetime-local"
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Selesai (Tanggal & Jam)
            </label>
            <input
              type="datetime-local"
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Harga (Rp)</label>
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">Kuota Peserta</label>
            <input
              type="number"
              min={1}
              value={form.quota}
              onChange={(e) => setForm({ ...form, quota: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              URL Foto / Banner Event (opsional)
            </label>
            <input
              type="url"
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="input-field"
            />
            {form.image_url && (
              <img
                src={form.image_url}
                alt="Preview banner event"
                className="mt-2 h-32 w-full rounded-xl object-cover"
              />
            )}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-700">Deskripsi</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Ringkasan kegiatan..."
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            {formError && (
              <div className="mb-3 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-medium text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{formError}</span>
              </div>
            )}
            <button type="submit" disabled={saving} className="btn-accent">
              {saving ? 'Menyimpan...' : 'Simpan Event'}
            </button>
          </div>
        </form>
      )}

      {formSuccess && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{formSuccess}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Total Event</p>
            <Calendar className="h-5 w-5 text-brand-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{events.length}</p>
          <p className="mt-1 text-xs text-slate-500">Aktif di Kabupaten ABC</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Total Peserta</p>
            <Users className="h-5 w-5 text-accent-500" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats?.totalParticipants?.toLocaleString('id-ID') ?? '—'}
          </p>
          <p className="mt-1 text-xs text-emerald-600">+12% dibanding bulan lalu</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Okupansi Kuota</p>
            <TrendingUp className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats ? `${stats.occupancyRate}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">Rata-rata keterisian venue</p>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-500">Check-in Hari Ini</p>
            <QrCode className="h-5 w-5 text-brand-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">
            {stats?.checkedInToday ?? '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500">Terverifikasi via QR Code</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* AI Simple Clustering */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent-500" />
            <h2 className="text-lg font-bold text-slate-900">
              Pengelompokan Data Peserta (Sistem Cerdas)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Segmentasi sederhana berdasarkan kategori event dan minat peserta untuk membantu
            perencanaan promosi Diskominfo.
          </p>

          <div className="mt-6 space-y-5">
            {(stats?.clusters || []).map((c) => (
              <div key={c.id}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-900">{c.name}</span>
                  <span className="font-semibold text-slate-600">
                    {c.count} peserta ({c.share}%)
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.share}%` }} />
                </div>
                <p className="mt-1 text-xs text-slate-500">{c.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* QR Check-in Validator */}
        <div className="card p-6">
          <div className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-brand-600" />
            <h2 className="text-lg font-bold text-slate-900">Check-in QR Code</h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Masukkan atau pindai kode QR e-tiket peserta untuk memvalidasi kehadiran.
          </p>

          <form onSubmit={handleCheckIn} className="mt-5 space-y-3">
            <input
              type="text"
              value={qrInput}
              onChange={(e) => setQrInput(e.target.value)}
              placeholder="Contoh: KRN-01-A9X2K1"
              className="input-field font-mono uppercase"
              required
            />
            <div className="grid grid-cols-2 gap-2">
              <button type="submit" disabled={checking} className="btn-primary w-full">
                {checking ? 'Validasi...' : 'Validasi'}
              </button>
              <button
                type="button"
                onClick={() => setShowScanner((prev) => !prev)}
                className="btn-secondary w-full"
              >
                <Camera className="h-4 w-4" />
                {showScanner ? 'Tutup' : 'Scan Kamera'}
              </button>
            </div>
          </form>

          {showScanner && (
            <QRScanner
              onClose={() => setShowScanner(false)}
              onScan={async (code) => {
                setShowScanner(false);
                setQrInput(code);
                setChecking(true);
                const res = await submitCheckIn(code.trim());
                setCheckInResult(res.data);
                setChecking(false);
                setQrInput('');
                loadData();
              }}
            />
          )}

          {checkInResult && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl p-3 text-xs ${
                checkInResult.success
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              {checkInResult.success ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{checkInResult.message}</span>
            </div>
          )}
        </div>
      </div>

      {/* Event Management Table */}
      <div className="card mt-8 overflow-hidden">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-base font-bold text-slate-900">Manajemen & Okupansi Event</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-6 py-3">Event</th>
                <th className="px-6 py-3">Kategori</th>
                <th className="px-6 py-3">Tanggal</th>
                <th className="px-6 py-3">Hadir (Check-in)</th>
                <th className="px-6 py-3">Kuota Tersedia</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((ev) => {
                const registered = ev.registered || 0;
                const checkedIn = ev.checked_in || 0;
                const quota = ev.quota || 1;
                const available = Math.max(0, quota - registered);
                const pct = Math.round((checkedIn / quota) * 100);
                return (
                  <tr key={ev.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-semibold text-slate-900">{ev.title}</td>
                    <td className="px-6 py-3.5 text-slate-600">{ev.category}</td>
                    <td className="px-6 py-3.5 text-slate-600">{formatDateID(ev.date)}</td>
                    <td className="px-6 py-3.5 font-semibold text-brand-700">
                      {checkedIn} / {quota} ({pct}%)
                    </td>
                    <td className="px-6 py-3.5 text-slate-700">
                      {available} tersisa
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          available === 0
                            ? 'bg-rose-100 text-rose-700'
                            : pct >= 85 || registered / quota >= 0.85
                              ? 'bg-accent-100 text-accent-700'
                              : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {available === 0
                          ? 'Penuh'
                          : pct >= 85 || registered / quota >= 0.85
                            ? 'Hampir Penuh'
                            : 'Dibuka'}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleEditEvent(ev)}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-brand-50 hover:text-brand-600"
                          title="Edit event"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev)}
                          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                          title="Hapus event"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
