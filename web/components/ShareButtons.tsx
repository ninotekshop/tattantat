'use client';
import { useEffect, useState } from 'react';
import { Share2, Link2, QrCode, Check } from 'lucide-react';

const FacebookIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877f2" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
import { QRCodeSVG } from 'qrcode.react';

/** Chia sẻ một trang: Web Share (điện thoại: có Zalo, Messenger...), Facebook, sao chép link, mã QR. Đường dẫn tương đối được đổi sang đầy đủ ở trình duyệt. */
export function ShareButtons({ path, title, compact = false }: { path: string; title: string; compact?: boolean }) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [qr, setQr] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setUrl(new URL(path, window.location.origin).toString()); setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function'); }, [path]);
  const btn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 6, padding: compact ? '6px 10px' : '8px 14px', border: '1px solid #d5e3db', borderRadius: 999, background: '#fff', color: '#0f172a', fontSize: 13.5, fontWeight: 600, cursor: 'pointer', textDecoration: 'none' };
  async function copy() {
    try { await navigator.clipboard.writeText(url); } catch { const t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  }
  if (!url) return null;
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
    {canShare && <button type="button" style={btn} onClick={() => { void navigator.share({ title, url }).catch(() => {}); }}><Share2 size={16} />Chia sẻ</button>}
    <a style={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer"><FacebookIcon />Facebook</a>
    <button type="button" style={btn} onClick={copy}>{copied ? <Check size={16} color="#00a65a" /> : <Link2 size={16} />}{copied ? 'Đã sao chép' : 'Sao chép link'}</button>
    <button type="button" style={btn} onClick={() => setQr(v => !v)} aria-expanded={qr}><QrCode size={16} />Mã QR</button>
    {qr && <div style={{ flexBasis: '100%', padding: 12, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 'fit-content' }}>
      <QRCodeSVG value={url} size={160} marginSize={2} />
      <small style={{ color: '#64748b' }}>Quét để mở trang này</small>
    </div>}
  </div>;
}
