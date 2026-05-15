export function getGitHubOAuthUrl(redirectUri: string) {
  const params = new URLSearchParams({ client_id: process.env.GITHUB_CLIENT_ID!, redirect_uri: redirectUri, scope: "repo workflow user" });
  return `https://github.com/login/oauth/authorize?${params}`;
}
export async function exchangeCodeForToken(code: string) {
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID!, client_secret: process.env.GITHUB_CLIENT_SECRET!, code }),
  });
  const data = await res.json();
  return data.access_token;
}
