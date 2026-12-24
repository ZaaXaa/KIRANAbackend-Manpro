import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users } from 'lucide-react';
import { formatDateID, formatRupiah } from '../data/mockData';

export default function EventCard({ event }) {
  const remaining = Math.max(0, (event.quota || 0) - (event.registered || 0));

  return (
    <Link
      to={`/events/${event.id}`}
      className="card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative h-48 overflow-hidden bg-slate-200">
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
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
          {event.category}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {formatRupiah(event.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-base font-bold text-slate-900 transition group-hover:text-brand-700">
          {event.title}
        </h3>

        <div className="mt-3 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-600" />
            <span>{formatDateID(event.date)}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-500" />
            <span className="line-clamp-1">{event.location}</span>
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
          <span className="flex items-center gap-1.5 font-medium text-slate-500">
            <Users className="h-3.5 w-3.5" />
            Sisa {remaining} kuota
          </span>
          <span className="font-semibold text-brand-600 group-hover:underline">
            Lihat detail →
          </span>
        </div>
      </div>
    </Link>
  );
}
