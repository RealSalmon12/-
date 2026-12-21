// 하단 탭과 버튼에 쓰는 선 아이콘 (currentColor 사용)
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const HomeIcon = () => (
  <svg {...base}><path d="M4 10.5 12 4l8 6.5V20H4z" /><path d="M10 20v-5h4v5" /></svg>
)
export const PencilIcon = () => (
  <svg {...base}><path d="M5 19h4L19.5 8.5a2.1 2.1 0 0 0-3-3L6 16z" /><path d="M14.5 7.5l2 2" /></svg>
)
export const PaperIcon = () => (
  <svg {...base}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></svg>
)
export const TrayIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 11h18M10 11v8M9 5v6M15 5v6" /></svg>
)
export const GridIcon = () => (
  <svg {...base}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9.5h16M4 15h16M10 4v16" /></svg>
)
export const PlusIcon = () => (
  <svg {...base} width="20" height="20"><path d="M12 5v14M5 12h14" /></svg>
)
export const ChatIcon = () => (
  <svg {...base}><path d="M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-4 3.5V17H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" /><path d="M8.5 10h7M8.5 13h4" /></svg>
)
export const PhotoIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="9" cy="10" r="1.6" /><path d="m21 16-5-5-8 8" /></svg>
)
export const PollIcon = () => (
  <svg {...base}><path d="M5 20V10M12 20V4M19 20v-7" /></svg>
)
export const BellIcon = () => (
  <svg {...base}><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20.5a2 2 0 0 0 4 0" /></svg>
)
export const MegaphoneIcon = () => (
  <svg {...base}><path d="M4 10v4h3l7 4V6L7 10z" /><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5" /></svg>
)
export const CalendarIcon = () => (
  <svg {...base}><rect x="4" y="5" width="16" height="15" rx="2.5" /><path d="M4 10h16M9 3v4M15 3v4" /></svg>
)
export const ChevronIcon = () => (
  <svg {...base} width="18" height="18"><path d="m9 6 6 6-6 6" /></svg>
)
export const MoreIcon = () => (
  <svg {...base}><circle cx="5.5" cy="12" r="1.3" /><circle cx="12" cy="12" r="1.3" /><circle cx="18.5" cy="12" r="1.3" /></svg>
)
export const GearIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="3" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" /></svg>
)
export const FlagIcon = () => (
  <svg {...base}><path d="M6 21V4M6 4h11l-2 4 2 4H6" /></svg>
)
export const UsersIcon = () => (
  <svg {...base}><circle cx="9" cy="8.5" r="3.5" /><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3.5 3.5 0 0 1 0 6.5M21 20a6 6 0 0 0-3.5-5.4" /></svg>
)
