import React, { useEffect, useState } from "react";
import { createLink, listLinks, deleteLink } from "../api";
import LinkForm from "../components/LinkForm";
import LinksTable from "../components/LinksTable";

export default function Dashboard() {
  const [links, setLinks] = useState([]);

  async function load() {
    const data = await listLinks();
    setLinks(data);
  }

  async function handleCreate(data) {
    await createLink(data);
    await load();
  }

  async function handleDelete(code) {
    await deleteLink(code);
    await load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[600px] space-y-10">
        
        {/* Create Box */}
        <div className="bg-white p-6 shadow rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Create Short URL</h2>
          <LinkForm onCreate={handleCreate} />
        </div>

        {/* Links Table */}
        <div className="bg-white p-6 shadow rounded-xl">
          <h2 className="text-xl font-semibold mb-4">All Shortened Links</h2>
          <LinksTable links={links} onDelete={handleDelete} />
        </div>

      </div>
    </div>
  );
}
