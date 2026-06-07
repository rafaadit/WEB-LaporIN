const config = {
  pending:     { label: 'Menunggu',   className: 'bg-yellow-100 text-yellow-700' },
  approved:    { label: 'Disetujui',  className: 'bg-blue-100 text-blue-700' },
  rejected:    { label: 'Ditolak',    className: 'bg-red-100 text-red-700' },
  in_progress: { label: 'Diproses',   className: 'bg-purple-100 text-purple-700' },
  resolved:    { label: 'Selesai',    className: 'bg-green-100 text-green-700' },
};

export default function StatusBadge({ status }) {
  const s = config[status] || { label: status, className: 'bg-gray-100 text-gray-700' };
  return (
    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${s.className}`}>
      {s.label}
    </span>
  );
}
