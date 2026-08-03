// ─── App-wide constants ───────────────────────────────────────────────────────

export const APP_NAME       = 'CampusReConnect';
export const APP_SHORT_NAME = 'CRC';
export const UNIVERSITY     = 'University of Dhaka';

// ─── Pagination ───────────────────────────────────────────────────────────────
export const PAGE_SIZE = 10;

// ─── Auth storage key ────────────────────────────────────────────────────────
export const AUTH_STORAGE_KEY = 'campusreconnect_auth';

// ─── Roles ────────────────────────────────────────────────────────────────────
export const ROLES = /** @type {const} */ ({
  STUDENT: 'student',
  FACULTY: 'faculty',
  ADMIN:   'admin',
});

// ─── Post types ───────────────────────────────────────────────────────────────
export const POST_TYPES = /** @type {const} */ ({
  RESEARCH:      'research',
  COLLABORATION: 'collaboration',
  DISCUSSION:    'discussion',
  ANNOUNCEMENT:  'announcement',
});

// ─── Sort options ─────────────────────────────────────────────────────────────
export const SORT_OPTIONS = [
  { value: 'latest',    label: 'Latest'     },
  { value: 'trending',  label: 'Trending'   },
  { value: 'most_liked', label: 'Most Liked' },
];

// ─── Avatar placeholder ───────────────────────────────────────────────────────
export const avatarUrl = (seed) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}`;

// ─── Breakpoints (match Tailwind defaults) ────────────────────────────────────
export const BREAKPOINTS = {
  sm:  640,
  md:  768,
  lg:  1024,
  xl:  1280,
  '2xl': 1536,
};
