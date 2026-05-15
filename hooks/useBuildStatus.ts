"use client";
import { useEffect, useState } from "react";
import { subscribeToBuildUpdates } from "@/lib/realtime/build-updates";
export function useBuildStatus(buildId: string, initialStatus: string) {
  const [status, setStatus] = useState(initialStatus);
  const [build, setBuild] = useState<any>(null);
  useEffect(() => {
    if (!buildId) return;
    const unsubscribe = subscribeToBuildUpdates(buildId, (updated) => { setStatus(updated.status); setBuild(updated); });
    return unsubscribe;
  }, [buildId]);
  return { status, build };
}
