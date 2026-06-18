import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// Menggabungkan class Tailwind dan menyelesaikan konflik class yang bertabrakan.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
