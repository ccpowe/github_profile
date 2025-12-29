import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Download,
  GitFork,
  Github,
  Globe,
  Mail,
  MapPin,
  Sparkles,
  Star,
  Twitter,
} from "lucide-react";
import { fetchGithubUser, fetchUserRepos } from "../lib/api";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [user, repos] = await Promise.all([
      fetchGithubUser("ccpowe"),
      fetchUserRepos("ccpowe"),
    ]);
    return { user, repos };
  },
  component: Index,
});

const normalizeUrl = (value: string) => {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  return `https://${value}`;
};

function Index() {
  const { user, repos } = Route.useLoaderData();
  const websiteUrl = user.blog ? normalizeUrl(user.blog) : "";
  const twitterUrl = user.twitter_username
    ? `https://x.com/${user.twitter_username}`
    : "";

  return (
    <div className="relative min-h-screen bg-soft-spotlight text-stone-900">
      <div className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-10 h-56 w-56 rounded-full bg-amber-200/60 blur-3xl" />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-16">
        <header className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3 animate-rise">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-stone-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open-source identity
            </div>
            <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Open Source Builder
            </h1>
            <p className="max-w-xl text-base text-stone-600 md:text-lg">
              I build calm, useful interfaces and keep my work open so others
              can learn, remix, and ship faster.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 animate-rise">
            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-stone-900 bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              <Mail className="h-4 w-4" />
              Open GitHub
            </a>
            <a
              href={websiteUrl || "#repos"}
              target={websiteUrl ? "_blank" : undefined}
              rel={websiteUrl ? "noreferrer" : undefined}
              className="flex items-center gap-2 rounded-full border border-stone-300 bg-white/80 px-5 py-2.5 text-sm font-medium text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-400"
            >
              <Download className="h-4 w-4" />
              {websiteUrl ? "Read Blog" : "View Repos"}
            </a>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative flex flex-col gap-4 rounded-[28px] border border-stone-200 bg-white/95 p-8 card-shadow animate-rise">
            <div className="absolute left-1/2 top-2 h-24 w-24 -translate-x-1/2">
              <div className="absolute left-1/2 top-0 h-6 w-20 -translate-x-1/2 rounded-full border border-stone-300 bg-gradient-to-b from-stone-200 via-stone-100 to-stone-50 shadow-sm" />
              <div className="absolute left-1/2 top-6 h-6 w-6 -translate-x-1/2 rounded-full border border-stone-300 bg-gradient-to-br from-stone-100 to-stone-200 shadow-inner" />
              <div className="absolute left-1/2 top-9 h-10 w-2 -translate-x-1/2 rounded-full bg-stone-200/70" />
              <div className="absolute left-1/2 top-6 h-3 w-3 -translate-x-1/2 rounded-full border border-stone-400 bg-white shadow-sm" />
            </div>

            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-stone-400">
              <span>Open Source</span>
              <span>{new Date(user.created_at).getFullYear()}</span>
            </div>

            <div className="flex flex-wrap items-start gap-5">
              <div className="flex flex-1 flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-semibold tracking-[0.4em] text-stone-800">
                    CCPOWE
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.5em] text-stone-400">
                    badge
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src={user.avatar_url}
                    alt={user.name || user.login}
                    className="h-20 w-20 rounded-2xl border border-stone-200 object-cover"
                  />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                      hello, my name is
                    </p>
                    <h2 className="font-display text-2xl font-semibold">
                      {user.name || "CCPOWE"}
                    </h2>
                    <p className="text-sm text-stone-500">
                      {user.bio || "Open-source builder"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-4 text-sm text-stone-600">
                  <div className="flex items-center justify-between">
                    <span className="uppercase text-xs tracking-[0.3em] text-stone-400">
                      employee code
                    </span>
                    <span className="font-mono text-stone-700">
                      {new Date(user.created_at).getFullYear()}-{user.id}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="uppercase text-xs tracking-[0.3em] text-stone-400">
                      system handle
                    </span>
                    <span className="font-mono text-stone-700">
                      {user.login.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-500">
                    <MapPin className="h-4 w-4" />
                    {user.location || "Remote"}
                  </div>
                </div>
              </div>

              <div className="flex w-20 flex-col items-center gap-2 rounded-2xl border border-stone-200 bg-stone-50 px-3 py-4 text-[10px] uppercase tracking-[0.2em] text-stone-400">
                <span>Dec</span>
                <div className="grid grid-rows-12 gap-1">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-2 w-2 rounded-[3px] ${
                        index % 4 === 0
                          ? "bg-emerald-500"
                          : index % 3 === 0
                            ? "bg-emerald-300"
                            : "bg-emerald-100"
                      }`}
                    />
                  ))}
                </div>
                <span>Jan</span>
                <div className="mt-2 w-full border-t border-stone-200" />
                <div className="grid grid-rows-6 gap-1">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-2 w-2 rounded-[3px] ${
                        index % 2 === 0 ? "bg-emerald-400" : "bg-emerald-200"
                      }`}
                    />
                  ))}
                </div>
                <span>Oct</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-0.5">
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-300"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3 w-3 text-stone-400" />
              </a>
              {twitterUrl && (
                <a
                  href={twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-300"
                >
                  <Twitter className="h-4 w-4" />
                  X
                  <ArrowUpRight className="h-3 w-3 text-stone-400" />
                </a>
              )}
              {websiteUrl && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm text-stone-700 transition hover:-translate-y-0.5 hover:border-stone-300"
                >
                  <Globe className="h-4 w-4" />
                  Website
                  <ArrowUpRight className="h-3 w-3 text-stone-400" />
                </a>
              )}
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-500">
              <span className="uppercase tracking-[0.3em]">
                open source credential
              </span>
              <span className="font-mono text-xs text-stone-600">
                verified via github.com/{user.login}
              </span>
              <div className="pointer-events-none absolute -top-6 right-5 rotate-[-6deg] text-stone-700/90">
                <span className="font-signature text-3xl">
                  {user.name || user.login}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 animate-rise">
            <div className="rounded-[28px] border border-emerald-900/40 bg-emerald-900 px-8 py-7 text-emerald-50 card-shadow">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-emerald-200">
                <span>Open Source Signal</span>
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="mt-6 rounded-2xl border border-emerald-200/40 bg-emerald-950 px-5 py-4 font-mono text-sm">
                <p className="text-emerald-300">identity@oss:~$</p>
                <p className="text-emerald-100">{user.login.toUpperCase()}</p>
              </div>
              <div className="mt-6 space-y-2 font-mono text-xs text-emerald-100/90">
                <p>signal: building in public</p>
                <p>motto: share, iterate, empower</p>
                <p>focus: interfaces · tooling · docs</p>
              </div>
            </div>

            <div className="rounded-[24px] border border-stone-200 bg-white/90 px-6 py-5 card-shadow">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-stone-400">
                <span>Year in Code</span>
                <span>{new Date().getFullYear()}</span>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-stone-200 bg-white p-3">
                <img
                  src={`https://ghchart.rshah.org/${user.login}`}
                  alt={`${user.login} contribution chart`}
                  className="h-28 w-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 text-xs text-stone-500">
                Contributions chart sourced from GitHub public data.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.45fr_0.55fr]">
          <div className="rounded-[24px] border border-stone-200 bg-white/90 p-6 card-shadow animate-rise">
            <h3 className="font-display text-lg font-semibold">
              Highlights
            </h3>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Public repositories</span>
                <span className="font-mono text-stone-900">
                  {user.public_repos}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Followers</span>
                <span className="font-mono text-stone-900">
                  {user.followers}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Following</span>
                <span className="font-mono text-stone-900">
                  {user.following}
                </span>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs text-stone-500">
              Profile data sourced from GitHub API.
            </div>
          </div>

          <div
            id="repos"
            className="rounded-[24px] border border-stone-200 bg-white/90 p-6 card-shadow animate-rise"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">
                Latest repositories
              </h3>
              <span className="text-xs uppercase tracking-[0.3em] text-stone-400">
                {repos.length} total
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group block rounded-[20px] border border-stone-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-stone-300"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-stone-900 group-hover:text-emerald-700">
                      {repo.name}
                    </h4>
                    <span className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 text-[11px] text-stone-500">
                      {repo.language || "Code"}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 min-h-[36px] text-xs text-stone-600">
                    {repo.description || "No description provided."}
                  </p>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-stone-500">
                    <span className="flex items-center gap-1">
                      <Star size={12} className="mb-0.5" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} className="mb-0.5" />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
