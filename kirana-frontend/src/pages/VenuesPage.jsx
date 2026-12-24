import React from 'react';
import { MapPin, Users, Building2 } from 'lucide-react';
import { VENUES } from '../data/mockData';

export default function VenuesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600">
        <Building2 className="h-4 w-4" /> Manajemen Venue
      </div>
      <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Daftar Venue Kabupaten ABC</h1>
      <p className="mt-2 text-sm text-slate-600">
        Informasi lokasi, kapasitas, dan fasilitas pendukung penyelenggaraan event daerah.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {VENUES.map((venue) => (
          <div key={venue.id} className="card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {venue.type}
                </span>
                <h2 className="mt-3 text-xl font-bold text-slate-900">{venue.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin className="h-4 w-4 text-accent-500" /> {venue.address}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 px-4 py-2 text-center">
                <Users className="mx-auto h-4 w-4 text-brand-600" />
                <p className="mt-0.5 text-sm font-extrabold text-slate-900">
                  {venue.capacity.toLocaleString('id-ID')}
                </p>
                <p className="text-[10px] text-slate-500">kapasitas</p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-500">Fasilitas</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {venue.facilities.map((fac) => (
                  <span
                    key={fac}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {fac}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
