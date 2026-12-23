// src/utils/imageUrl.js — one resolver for backend-relative upload paths.
import { API_BASE } from './api';

export const imageUrl = (u) => {
  if (!u) return '';
  if (/^(https?:|data:|blob:)/.test(u)) return u;
  return `${API_BASE}${u.startsWith('/') ? '' : '/'}${u}`;
};

export default imageUrl;
