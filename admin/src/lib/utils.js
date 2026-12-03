import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Add the backend URL configuration
export const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:7000';
