import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6 flex flex-col items-center justify-center gap-6">
      <div className="max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 shadow-lg">
        <h1 className="text-4xl font-semibold">Task Management System</h1>
        <p className="mt-4 text-slate-600">
          Login or register to manage your tasks with search, filters, and real-time UI feedback.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/login" className="rounded-full bg-slate-900 px-5 py-3 text-white hover:bg-slate-700 transition">
            Login
          </Link>
          <Link href="/register" className="rounded-full border border-slate-300 px-5 py-3 text-slate-900 hover:bg-slate-50 transition">
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
