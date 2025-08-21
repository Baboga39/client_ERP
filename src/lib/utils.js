import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"
import {jwtDecode} from 'jwt-decode'


export function cn(...inputs) {
  return twMerge(clsx(inputs));
}



export const extractUserIdFromToken = (token) => {
  try {
    const decoded = jwtDecode(token)
    return decoded
  } catch (error) {
    return error
  }
}
