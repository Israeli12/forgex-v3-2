import { createGitHubClient } from "./client";
export async function getUserRepos(token: string) {
  const client = createGitHubClient(token);
  return client.getRepos();
}
export async function getRepoBranches(token: string, owner: string, repo: string) {
  const client = createGitHubClient(token);
  return client.getBranches(owner, repo);
}
