import Link from 'next/link';
import StatusBadge from './StatusBadge';
import { MapPin, MessageSquare, Calendar, Tag } from 'lucide-react';

export default function ReportCard({ report }) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  return (
    <Link href={`/reports/${report.id}`}
      className="card p-5 flex gap-4 hover:shadow-md transition-shadow cursor-pointer block">
      {/* Thumbnail */}
      <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
        {report.thumbnail ? (
          <img src={`${API_URL}${report.thumbnail}`} alt={report.title}
            className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <MapPin className="w-6 h-6 text-gray-300" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{report.title}</h3>
          <StatusBadge status={report.status} />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-2">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />{report.location}
          </span>
          <span className="flex items-center gap-1">
            <Tag className="w-3 h-3" />{report.category_name}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(report.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        </div>

        <p className="text-xs text-gray-400 mt-1">Oleh: {report.user_name}</p>
      </div>
    </Link>
  );
}
