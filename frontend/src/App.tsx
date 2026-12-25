import { useEffect, useState } from 'react';

interface HealthStatus {
  status: 'ok' | 'error';
  database: 'connected' | 'disconnected';
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/health`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return (await res.json()) as HealthStatus;
      })
      .then((data) => setHealth(data))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Không kết nối được Backend');
      });
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center p-6">
      <section className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Mini Approval · Ngày 1
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
          Kiểm tra kết nối Fullstack
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Frontend React đang gọi endpoint{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
            GET /api/health
          </code>{' '}
          của Backend.
        </p>

        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
          {!health && !error && (
            <span className="text-slate-600">Đang kiểm tra kết nối Backend...</span>
          )}
          {error && (
            <div className="text-rose-700">
              <p className="font-medium">Chưa kết nối được Backend</p>
              <p className="mt-1 text-xs text-rose-600">
                Chi tiết: {error}. Hãy chắc chắn bạn đã chạy <code>npm run dev</code> trong thư mục <code>backend/</code>.
              </p>
            </div>
          )}
          {health && (
            <div className="space-y-1 text-emerald-700">
              <p className="font-medium">Kết nối thành công</p>
              <p className="text-xs">
                API status: <strong>{health.status}</strong> · Database:{' '}
                <strong>{health.database}</strong>
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
