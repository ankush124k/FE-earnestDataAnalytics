'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTask, deleteTask, getTasks, logout, toggleTask, updateTask } from '../lib/api';
import Toast from './Toast';

export default function TaskDashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [toast, setToast] = useState({ message: '', type: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('accessToken');
    if (!token) {
      router.push('/login');
      return;
    }
    loadTasks();
  }, [page, statusFilter]);

  useEffect(() => {
    if (!toast.message) return;
    const timer = setTimeout(() => setToast({ message: '', type: '' }), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function loadTasks() {
    setLoading(true);
    try {
      const filters = {
        page,
        limit,
        search: search.trim() || undefined,
        status: statusFilter === 'all' ? undefined : statusFilter,
      };
      const result = await getTasks(filters);
      setTasks(result.tasks || []);
      setTotal(result.total || 0);
    } catch (error) {
      if (error.message.toLowerCase().includes('token')) {
        router.push('/login');
      }
      setToast({ message: error.message || 'Unable to load tasks', type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      if (!title.trim() || !description.trim()) {
        setToast({ message: 'Title and description are required', type: 'error' });
        return;
      }

      if (selectedTask) {
        await updateTask(selectedTask.id, { title: title.trim(), description: description.trim(), status: selectedTask.status });
        setToast({ message: 'Task updated', type: 'success' });
      } else {
        await createTask({ title: title.trim(), description: description.trim() });
        setToast({ message: 'Task created', type: 'success' });
      }

      setTitle('');
      setDescription('');
      setSelectedTask(null);
      loadTasks();
    } catch (error) {
      setToast({ message: error.message || 'Unable to save task', type: 'error' });
    }
  }

  function handleEdit(task) {
    setSelectedTask(task);
    setTitle(task.title);
    setDescription(task.description);
  }

  async function handleDelete(taskId) {
    try {
      await deleteTask(taskId);
      setToast({ message: 'Task deleted', type: 'success' });
      loadTasks();
    } catch (error) {
      setToast({ message: error.message || 'Unable to delete task', type: 'error' });
    }
  }

  async function handleToggle(taskId) {
    try {
      await toggleTask(taskId);
      setToast({ message: 'Task status updated', type: 'success' });
      loadTasks();
    } catch (error) {
      setToast({ message: error.message || 'Unable to toggle task', type: 'error' });
    }
  }

  async function handleLogout() {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      setToast({ message: 'Logout failed', type: 'error' });
    }
  }

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-md sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Task Dashboard</h1>
            <p className="mt-2 text-slate-600">Search, filter, add, edit, delete, and toggle your tasks.</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-full bg-rose-500 px-5 py-3 text-white shadow-sm hover:bg-rose-600"
          >
            Logout
          </button>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-md">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Tasks</h2>
                <p className="text-sm text-slate-600">Filter and search your personal task list.</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="search"
                  placeholder="Search title..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="rounded-2xl border border-slate-300 px-4 py-2 focus:border-slate-900 outline-none"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-2xl border border-slate-300 px-4 py-2 focus:border-slate-900 outline-none"
                >
                  <option value="all">All status</option>
                  <option value="true">Complete</option>
                  <option value="false">Incomplete</option>
                </select>
                <button
                  onClick={() => {
                    setPage(1);
                    loadTasks();
                  }}
                  className="rounded-2xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">
                  Loading tasks...
                </div>
              ) : tasks.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
                  No tasks found. Add one using the form.
                </div>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
                        <p className="mt-2 text-slate-600">{task.description}</p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${
                          task.status ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {task.status ? 'Complete' : 'Incomplete'}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        onClick={() => handleToggle(task.id)}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
                      >
                        Toggle
                      </button>
                      <button
                        onClick={() => handleEdit(task)}
                        className="rounded-2xl border border-slate-300 px-4 py-2 text-slate-900 hover:bg-slate-slate-50"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="rounded-2xl bg-rose-500 px-4 py-2 text-white hover:bg-rose-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  className="rounded-2xl border border-slate-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Prev
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                  className="rounded-2xl border border-slate-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-md">
            <h2 className="text-xl font-semibold text-slate-900">
              {selectedTask ? 'Edit task' : 'New task'}
            </h2>
            <p className="mt-2 text-slate-600">
              {selectedTask ? 'Update an existing task or clear the form.' : 'Create a new task for your list.'}
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-slate-700">Title</span>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-slate-900 focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-slate-700">Description</span>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-2 h-32 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-slate-900 focus:outline-none"
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700">
                  {selectedTask ? 'Update task' : 'Create task'}
                </button>
                {selectedTask && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTask(null);
                      setTitle('');
                      setDescription('');
                    }}
                    className="rounded-2xl border border-slate-300 px-5 py-3 text-slate-900 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      </div>
      <Toast {...toast} />
    </main>
  );
}
