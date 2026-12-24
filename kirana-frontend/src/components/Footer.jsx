import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold text-slate-900">KIRANA</p>
                <p className="text-xs text-slate-500">Katalog Informasi Ragam Acara Nusantara</p>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Platform pengelolaan event pariwisata Kabupaten ABC berbasis Sistem Cerdas untuk
              memudahkan pencarian, pemesanan tiket, dan check-in digital.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">Navigasi</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link to="/events" className="hover:text-brand-600">Katalog & Smart Search</Link></li>
              <li><Link to="/calendar" className="hover:text-brand-600">Kalender Event</Link></li>
              <li><Link to="/venues" className="hover:text-brand-600">Daftar Venue</Link></li>
              <li><Link to="/dashboard" className="hover:text-brand-600">Dashboard Penyelenggara</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">Privasi & Keamanan</p>
            <div className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <p>
                Data peserta, transaksi, dan QR credential dikelola sesuai prinsip pelindungan data
                pribadi (UU No. 27 Tahun 2022).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2027 Dinas Komunikasi dan Informatika Kabupaten ABC.</p>
          <p>Proyek Manajemen Proyek — S1 Informatika</p>
        </div>
      </div>
    </footer>
  );
}
