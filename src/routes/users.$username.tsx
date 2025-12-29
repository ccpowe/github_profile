// src/routes/users.$username.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { fetchGithubUser, fetchUserRepos } from "../lib/api";
import { ArrowLeft, Calendar, GitFork, MapPin, Star } from "lucide-react";
export const Route = createFileRoute("/users/$username")({
  // 并行获取数据：使用 Promise.all 让两个请求同时发出，速度更快
  loader: async ({ params }) => {
    const [user, repos] = await Promise.all([
      fetchGithubUser(params.username),
      fetchUserRepos(params.username),
    ]);
    return { user, repos };
  },
  component: UserProfile,
});

function UserProfile() {
  const { user, repos } = Route.useLoaderData();

  return (
    <div className="relative min-h-screen bg-soft-spotlight pb-20 text-stone-900">
      <div className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-40" />
      <div className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute right-12 top-6 h-56 w-56 rounded-full bg-amber-200/60 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-10">
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-stone-300 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500 transition hover:border-stone-400"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[28px] border border-stone-200 bg-white/95 p-8 card-shadow animate-rise">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar_url}
                  alt={user.name || user.login}
                  className="h-20 w-20 rounded-2xl border border-stone-200 object-cover"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                    GitHub profile
                  </p>
                  <h1 className="font-display text-3xl font-semibold">
                    {user.name || "Anonymous Builder"}
                  </h1>
                  <p className="font-mono text-sm text-stone-500">
                    @{user.login}
                  </p>
                </div>
              </div>
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-stone-900 bg-stone-900 px-5 py-2 text-sm font-semibold text-stone-50 transition hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Follow on GitHub
              </a>
            </div>

            {user.bio && (
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-stone-600">
                {user.bio}
              </p>
            )}

            <div className="mt-6 grid gap-4 rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4 text-sm text-stone-600 md:grid-cols-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-stone-400" />
                <span>{user.location || "Remote"}</span>
              </div>
              <div className="text-right font-mono text-xs text-stone-400 md:text-left">
                Updated {new Date(user.updated_at).toLocaleDateString()}
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-stone-100 pt-6 sm:grid-cols-3">
              <Stat label="Repositories" value={user.public_repos} />
              <Stat label="Followers" value={user.followers} />
              <Stat label="Following" value={user.following} />
            </div>
          </div>

          <div className="flex flex-col gap-6 animate-rise">
            <div className="rounded-[24px] border border-stone-200 bg-white/90 px-6 py-5 card-shadow">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-stone-400">
                <span>Profile pulse</span>
                <span>Live</span>
              </div>
              <div className="mt-4 space-y-3 text-sm text-stone-600">
                <p className="flex items-center justify-between">
                  <span>Public gists</span>
                  <span className="font-mono text-stone-900">
                    {user.public_gists}
                  </span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Account age</span>
                  <span className="font-mono text-stone-900">
                    {new Date(user.created_at).getFullYear()}
                  </span>
                </p>
                <p className="flex items-center justify-between">
                  <span>Latest update</span>
                  <span className="font-mono text-stone-900">
                    {new Date(user.updated_at).toLocaleDateString()}
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-[24px] border border-emerald-900/40 bg-emerald-900 px-6 py-5 text-emerald-50 card-shadow">
              <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">
                Live link
              </p>
              <p className="mt-3 font-mono text-sm text-emerald-100">
                github.com/{user.login}
              </p>
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/40 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                Open profile
              </a>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold">
              Latest repositories
            </h2>
            <span className="text-xs uppercase tracking-[0.3em] text-stone-400">
              {repos.length} total
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-[22px] border border-stone-200 bg-white/90 p-5 card-shadow transition hover:-translate-y-0.5 hover:border-stone-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-stone-900 group-hover:text-emerald-700">
                    {repo.name}
                  </h3>
                  <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs text-stone-500">
                    {repo.language || "Code"}
                  </span>
                </div>

                <p className="mt-2 line-clamp-2 min-h-[40px] text-sm text-stone-600">
                  {repo.description || "No description provided."}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs text-stone-500">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="mb-0.5" />
                    {repo.stargazers_count}
                  </div>
                  <div className="flex items-center gap-1">
                    <GitFork size={14} className="mb-0.5" />
                    {repo.forks_count}
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-stone-400">
                    <Calendar size={14} className="mb-0.5" />
                    {new Date(repo.updated_at).toLocaleDateString()}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl font-semibold text-stone-900">{value}</span>
      <span className="text-xs uppercase tracking-[0.3em] text-stone-400">
        {label}
      </span>
    </div>
  );
}
