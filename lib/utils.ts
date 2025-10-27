import { Item } from "@/app/schema"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const createInvoice = ( items : Item[]) => {
  if(items.length > 0) {
    
  } else return;
}