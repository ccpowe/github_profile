// src/routes/index.tsx
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      // 导航到动态路由 /users/$username
      navigate({ to: "/users/$username", params: { username } });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-6">
      <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        GitHub Profile Search
      </h1>
      <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-sm">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username (e.g. facebook)"
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-black text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>
    </div>
  );
}
