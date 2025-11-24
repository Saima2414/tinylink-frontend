import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <header className="bg-white shadow p-4 mb-8">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">TinyLink</h1>

          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4">
        <Outlet />
      </main>
    </div>
  );
}
