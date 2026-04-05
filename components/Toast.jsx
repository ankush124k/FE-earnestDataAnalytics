'use client';

export default function Toast({ message, type }) {
  if (!message) return null;
  const color = type === 'success' ? 'bg-emerald-500' : 'bg-rose-500';
  return (
    <div className={`fixed right-4 top-4 z-50 rounded-2xl px-5 py-4 text-white shadow-lg ${color}`}>
      {message}
    </div>
  );
}
