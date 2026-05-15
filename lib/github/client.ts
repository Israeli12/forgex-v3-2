export function createGitHubClient(token: string) {
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  const baseUrl = "https://api.github.com";
  return {
    async getRepos() { const res = await fetch(`${baseUrl}/user/repos?per_page=100&sort=updated`, { headers }); return res.json(); },
    async getBranches(owner: string, repo: string) { const res = await fetch(`${baseUrl}/repos/${owner}/${repo}/branches`, { headers }); return res.json(); },
    async triggerWorkflow(owner: string, repo: string, workflowId: string, ref: string, inputs: Record<string, string>) {
      const res = await fetch(`${baseUrl}/repos/${owner}/${repo}/actions/workflows/${workflowId}/dispatches`, { method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify({ ref, inputs }) });
      return res.status === 204;
    },
  };
}
