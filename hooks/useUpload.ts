"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function useUpload() {
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const supabase = createClient();
  const uploadZip = async (file: File, userId: string): Promise<string> => {
    setUploading(true); setProgress(0);
    const path = `${userId}/${Date.now()}_${file.name}`;
    const { error } = await supabase.storage.from("project-zips").upload(path, file);
    if (error) throw error;
    const { data: { publicUrl } } = supabase.storage.from("project-zips").getPublicUrl(path);
    setProgress(100); setUploading(false);
    return publicUrl;
  };
  return { uploadZip, progress, uploading };
}
