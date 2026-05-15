"use client";
import { useEffect, useState } from "react";
export function useGitHub(token: string) {
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!token) return;
    setLoading(true);
    fetch("/api/github/repos").then((r) => r.json()).then((data) => { setRepos(data || []); setLoading(false); }).catch(() => setLoading(false));
  }, [token]);
  return { repos, loading };
}
