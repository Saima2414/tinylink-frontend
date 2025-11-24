import React from "react";

export default function LinksTable({ links = [], onDelete }) {
  // Safety check: links MUST be an array
  if (!Array.isArray(links)) {
    return <div>No data</div>;
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full border-collapse">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="p-3 text-left">Code</th>
            <th className="p-3 text-left">Target URL</th>
            <th className="p-3 text-left">Clicks</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {links.length > 0 ? (
            links.map((l) => (
              <tr key={l.code} className="border-t hover:bg-gray-50 transition">

                {/* SHORT CODE REDIRECT */}
                <td className="p-3">
                  <a
                    href={`http://localhost:4000/${l.code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline font-medium"
                  >
                    {l.code}
                  </a>
                </td>

                {/* ORIGINAL URL */}
                <td className="p-3">
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-800 hover:underline"
                  >
                    {l.url.length > 40 ? l.url.slice(0, 40) + "..." : l.url}
                  </a>
                </td>

                {/* CLICKS */}
                <td className="p-3">{l.clicks}</td>

                {/* DELETE BUTTON */}
                <td className="p-3">
                  <button
                    onClick={() => onDelete(l.code)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="text-center py-3 text-gray-600">
                No links found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
