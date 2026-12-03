import { PlayCircle } from 'lucide-react';

/** Nhãn báo tin đăng có video (đặt trong khung ảnh có position: relative). */
export function VideoBadge({ show, size = 14 }: { show?: boolean; size?: number }) {
  if (!show) return null;
  return (
    <span title="Tin đăng có video" aria-label="Tin đăng có video" role="img"
      style={{ position: 'absolute', left: 8, bottom: 8, zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 8px 3px 5px', borderRadius: 999, background: 'rgba(220,38,38,.92)', border: '1.5px solid #fff', color: '#fff', fontSize: 12, fontWeight: 800, lineHeight: 1, boxShadow: '0 1px 4px rgba(0,0,0,.35)', pointerEvents: 'none' }}>
      <PlayCircle size={size} strokeWidth={2.4} />Video
    </span>
  );
}
