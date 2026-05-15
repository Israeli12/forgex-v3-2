export interface ValidationResult { valid: boolean; error?: string; sizeMB?: number; }
export function validateZip(file: File): ValidationResult {
  const sizeMB = file.size / (1024 * 1024);
  if (!file.name.endsWith(".zip")) return { valid: false, error: "File must be a .zip archive" };
  if (sizeMB > 100) return { valid: false, error: "File too large. Max size is 100MB" };
  return { valid: true, sizeMB: parseFloat(sizeMB.toFixed(2)) };
}
