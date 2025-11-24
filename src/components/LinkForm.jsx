import React, { useState } from "react";

export default function LinkForm({ onCreate }) {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");

  function submit(e) {
    e.preventDefault();
    onCreate({ url, code });
    setUrl("");
    setCode("");
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row gap-4"
    >
      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="flex-1 border rounded-md px-3 py-2"
        required
      />

      <input
        type="text"
        placeholder="Custom code (optional)"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="border rounded-md px-3 py-2 w-full md:w-60"
      />

      <button className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition">
        Create
      </button>
    </form>
  );
}
