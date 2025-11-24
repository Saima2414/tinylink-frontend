import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLinkStats } from "../api";

export default function CodeStats() {
  const { code } = useParams();
  const [link, setLink] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getLinkStats(code);
      setLink(data);
    }
    load();
  }, [code]);

  if (!link) return <p className="mt-10 text-center">Loading...</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        Stats for: {code}
      </h2>

      <div className="space-y-3">
        <p>
          <strong>Original URL:</strong>{" "}
          <a href={link.url} target="_blank" className="text-blue-600 underline">
            {link.url}
          </a>
        </p>

        <p><strong>Total Clicks:</strong> {link.clicks}</p>

        <p><strong>Created:</strong> {new Date(link.created_at).toLocaleString()}</p>

        <p>
          <strong>Last Clicked:</strong>{" "}
          {link.last_clicked ? new Date(link.last_clicked).toLocaleString() : "Never"}
        </p>
      </div>
    </div>
  );
}
