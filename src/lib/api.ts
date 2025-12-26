// src/lib/api.ts
import { notFound } from "@tanstack/react-router";
import type { GithubProfile, GithubRepo } from "./types"; // 记得导入 GithubRepo
export async function fetchGithubUser(
  username: string,
): Promise<GithubProfile> {
  const res = await fetch(`https://api.github.com/users/${username}`);

  if (!res.ok) {
    throw notFound(); // 触发 TanStack Router 的 404 处理
  }

  return res.json();
}
export async function fetchUserRepos(username: string): Promise<GithubRepo[]> {
  // 获取最近更新的 6 个仓库
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
  );

  if (!res.ok) {
    // 仓库获取失败通常不应该导致整个页面 404，这里我们可以返回空数组或者抛错
    // 为了简单起见，如果出错返回空数组
    return [];
  }

  return res.json();
}
