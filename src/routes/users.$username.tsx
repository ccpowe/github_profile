// src/routes/users.$username.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { fetchGithubUser, fetchUserRepos } from "../lib/api";
import { ArrowLeft, Star, GitFork, Calendar } from "lucide-react";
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
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      {/* 顶部导航栏 */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Search
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-8">
        {/* 用户信息卡片 */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
          <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-12 mb-6">
              <img
                src={user.avatar_url}
                alt={user.name}
                className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 bg-white shadow-md"
              />
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="mb-2 px-4 py-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-full font-medium text-sm hover:opacity-90 transition-opacity"
              >
                Follow on GitHub
              </a>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                {user.name}
              </h1>
              <p className="text-lg text-slate-500 dark:text-slate-400 font-mono">
                @{user.login}
              </p>
            </div>

            {user.bio && (
              <p className="mt-4 text-slate-700 dark:text-slate-300 max-w-2xl leading-relaxed">
                {user.bio}
              </p>
            )}

            <div className="flex gap-6 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <Stat label="Repositories" value={user.public_repos} />
              <Stat label="Followers" value={user.followers} />
              <Stat label="Following" value={user.following} />
            </div>
          </div>
        </div>

        {/* 仓库列表区域 */}
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          Latest Repositories
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group block p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors truncate pr-4">
                  {repo.name}
                </h3>
                <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                  {repo.language || "Code"}
                </span>
              </div>

              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 h-10 mb-4">
                {repo.description || "No description provided."}
              </p>

              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-500">
                <div className="flex items-center gap-1">
                  <Star size={14} className="mb-0.5" />
                  {repo.stargazers_count}
                </div>
                <div className="flex items-center gap-1">
                  <GitFork size={14} className="mb-0.5" />
                  {repo.forks_count}
                </div>
                <div className="flex items-center gap-1 ml-auto">
                  <Calendar size={14} className="mb-0.5" />
                  {new Date(repo.updated_at).toLocaleDateString()}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl font-bold text-slate-900 dark:text-white">
        {value}
      </span>
      <span className="text-sm text-slate-500 dark:text-slate-500">
        {label}
      </span>
    </div>
  );
}
