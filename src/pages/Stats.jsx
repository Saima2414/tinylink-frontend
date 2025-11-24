import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getLink } from "../api.js";

export default function Stats() {
  const { code } = useParams();
  const [link, setLink] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await getLink(code);
      setLink(data);
    }
    load();
  }, [code]);

  if (!link) return <div>Loading...</div>;
  if (link.error) return <div>Link not found</div>;

  const shortUrl = `${window.location.origin}/${code}`;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Stats for {code}</h2>

      <p><strong>Short URL:</strong>  
        <a className="text-blue-600 underline" href={shortUrl}>
          {shortUrl}
        </a>
      </p>

      <p><strong>Target URL:</strong> {link.target_url}</p>
      <p><strong>Total Clicks:</strong> {link.total_clicks}</p>
      <p><strong>Last Clicked:</strong> {link.last_clicked || "Never"}</p>
      <p><strong>Created At:</strong> {link.created_at}</p>

      <Link
        to="/"
        className="inline-block mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900"
      >
        ← Back
      </Link> 
    </div>
  );
}
