import { cn } from "@/lib/utils/cn";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: "primary" | "secondary" | "danger" | "ghost"; size?: "sm" | "md" | "lg"; loading?: boolean; }
export default function Button({ variant = "primary", size = "md", loading, className, children, disabled, ...props }: ButtonProps) {
  const variants = { primary: "bg-indigo-600 hover:bg-indigo-500 text-white", secondary: "bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white", danger: "bg-red-600 hover:bg-red-500 text-white", ghost: "text-gray-400 hover:text-white hover:bg-gray-800" };
  const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2.5 text-sm", lg: "px-6 py-3 text-base" };
  return <button className={cn("font-medium rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2", variants[variant], sizes[size], className)} disabled={disabled || loading} {...props}>{loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : children}</button>;
}
