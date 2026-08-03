import { formatDistanceToNow, format } from 'date-fns';

// ─── Date Helpers ──────────────────────────────────────────────────────────────
export const timeAgo = (dateString) =>
  formatDistanceToNow(new Date(dateString), { addSuffix: true });

export const formatDate = (dateString, pattern = 'MMM d, yyyy') =>
  format(new Date(dateString), pattern);

// ─── String Helpers ───────────────────────────────────────────────────────────
export const truncate = (str, maxLength = 120) =>
  str.length <= maxLength ? str : str.slice(0, maxLength).trimEnd() + '…';

export const initials = (name) =>
  name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

export const slugify = (str) =>
  str.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

// ─── Number Helpers ───────────────────────────────────────────────────────────
export const formatNumber = (n) => {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K';
  return String(n);
};

// ─── Validation ───────────────────────────────────────────────────────────────
/** Must be @du.ac.bd institutional email */
export const isValidDuEmail = (email) =>
  /^[a-zA-Z0-9._%+-]+@du\.ac\.bd$/.test(email.trim());

export const passwordStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { label: 'Weak',   color: 'bg-red-500',    width: 'w-1/5' };
  if (score <= 2) return { label: 'Fair',   color: 'bg-amber-500',  width: 'w-2/5' };
  if (score <= 3) return { label: 'Good',   color: 'bg-yellow-400', width: 'w-3/5' };
  if (score <= 4) return { label: 'Strong', color: 'bg-green-500',  width: 'w-4/5' };
  return             { label: 'Very Strong', color: 'bg-emerald-600', width: 'w-full' };
};

// ─── Storage Helpers ──────────────────────────────────────────────────────────
export const storage = {
  get:    (key)        => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set:    (key, value) => localStorage.setItem(key, JSON.stringify(value)),
  remove: (key)        => localStorage.removeItem(key),
  clear:  ()           => localStorage.clear(),
};

// ─── Class Merge ─────────────────────────────────────────────────────────────-
export const cn = (...classes) => classes.filter(Boolean).join(' ');

// ─── Debounce ────────────────────────────────────────────────────────────────
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// ─── Notification Icon Mapper ────────────────────────────────────────────────
export const notifIcon = (type) => {
  const map = { like: '❤️', comment: '💬', follow: '👤', community: '🏘️', bookmark: '🔖' };
  return map[type] ?? '🔔';
};

export const notifText = (n) => {
  const name = n.actor?.name ?? 'Someone';
  switch (n.type) {
    case 'like':      return `${name} liked your post "${n.targetTitle}"`;
    case 'comment':   return `${name} commented on "${n.targetTitle}"`;
    case 'follow':    return `${name} started following you`;
    case 'community': return `${name} invited you to join "${n.targetTitle}"`;
    case 'bookmark':  return `${name} bookmarked "${n.targetTitle}"`;
    default:          return `${name} interacted with you`;
  }
};
