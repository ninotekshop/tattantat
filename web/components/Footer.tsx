'use client';

import { Ic } from './Ic';
import Link from 'next/link';
import { POLICIES, COMPANY } from '../lib/policies';
import { ShieldCheck, Zap, Headphones, Tag, BadgeCheck } from 'lucide-react';

function FacebookIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
}

function YoutubeIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
}

function TiktokIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.96-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-.99.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.56-1.36 1.53-1.38 2.53-.08.97.35 1.96 1.09 2.59.83.71 2.01.91 3.03.55 1.1-.38 1.92-1.37 2.08-2.52.06-2.61.02-5.22.03-7.83 0-1.78.01-3.56 0-5.34z"/></svg>;
}

function ZaloIcon() {
  return <span style={{fontWeight:800, fontSize:12, letterSpacing:-0.5}}>Zalo</span>;
}

const popularKeywords = [
  'iPhone 15 Pro Max', 'Xe máy Honda Vision', 'Căn hộ Quy Nhơn', 'Laptop MacBook Air M2',
  'Tủ lạnh Inverter', 'Sofa phòng khách', 'Chó Poodle thuần chủng', 'Tuyển dụng nhân viên bán hàng',
  'Sửa chữa điều hòa tại nhà', 'Túi xách nữ da thật', 'Bán nhà mặt tiền', 'Đồng hồ thông minh'
];

export function Footer() {
  return (
    <footer className="main-footer">
      {/* POPULAR KEYWORDS SECTION (REQ 6) */}
      <div className="shell popular-keywords-section">
        <h4 className="popular-keywords-heading"><Tag size={16} color="#00a65a" /> Từ khóa phổ biến</h4>
        <div className="popular-keywords-tags">
          {popularKeywords.map(keyword => (
            <Link key={keyword} rel="nofollow" href={`/?q=${encodeURIComponent(keyword)}`} className="keyword-tag">
              {keyword}
            </Link>
          ))}
        </div>
      </div>

      {/* TRUST FEATURE STRIP (DESKTOP ONLY) */}
      <div className="footer-trust-strip desktop-only-flex">
        <div className="shell trust-strip-inner">
          <div className="trust-item">
            <ShieldCheck size={20} color="#00a65a" />
            <div>
              <strong>Mua bán an toàn</strong>
              <span>Giao dịch trực tiếp, xác thực người dùng</span>
            </div>
          </div>
          <div className="trust-item">
            <Zap size={20} color="#00a65a" />
            <div>
              <strong>Đăng tin nhanh</strong>
              <span>Hoàn toàn miễn phí, chỉ trong 30 giây</span>
            </div>
          </div>
          <div className="trust-item">
            <Headphones size={20} color="#00a65a" />
            <div>
              <strong>Hỗ trợ 24/7</strong>
              <span>Đội ngũ hỗ trợ nhiệt tình, tin cậy</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN FOOTER GRID (5 COLUMNS ON PC, COMPACT ON MOBILE) */}
      <div className="shell footer-main">
        {/* DESKTOP FOOTER 5 COLUMNS */}
        <div className="footer-grid-5 desktop-only-grid">
          {/* COL 1: BRAND */}
          <div className="footer-col brand-col">
            <Link href="/" className="footer-logo-link">
              <img src="/assets/logo.png" alt="Tất Tần Tật - Mua bán mọi thứ, gần bạn" className="footer-logo" />
            </Link>
            <p className="footer-slogan">Mua bán mọi thứ, gần bạn.</p>
            <p className="footer-desc">
              Nền tảng mua bán, trao đổi và kết nối người mua - người bán nhanh chóng, thuận tiện trên toàn quốc.
            </p>

            {/* BỘ CÔNG THƯƠNG BADGE */}
            <Link href="/regulations" className="bocongthuong-badge" style={{ textDecoration: 'none' }}>
              <div className="bct-icon"><Ic i={BadgeCheck} tone="inherit" style={{margin:0}}/></div>
              <div>
                <strong>ĐÃ THÔNG BÁO</strong>
                <span>BỘ CÔNG THƯƠNG</span>
              </div>
            </Link>
          </div>

          {/* COL 2: MUA BÁN */}
          <div className="footer-col">
            <h4 className="footer-heading">Mua bán</h4>
            <ul className="footer-links">
              <li><Link href="/danh-muc">Danh mục sản phẩm</Link></li>
              <li><Link rel="nofollow" href="/?sort=newest">Tin mới đăng</Link></li>
              <li><Link rel="nofollow" href="/?sort=popular">Sản phẩm nổi bật</Link></li>
              <li><Link rel="nofollow" href="/?sort=nearby">Gần bạn (GPS)</Link></li>
              <li><Link rel="nofollow" href="/favorites">Yêu thích</Link></li>
              <li><Link href="/dang-tin" className="highlight-link">Đăng tin miễn phí</Link></li>
            </ul>
          </div>

          {/* COL 3: HỖ TRỢ */}
          <div className="footer-col">
            <h4 className="footer-heading">Hỗ trợ</h4>
            <ul className="footer-links">
              <li><Link href="/gioi-thieu">Trung tâm trợ giúp</Link></li>
              <li><Link href="/quy-dinh-dang-tin">Hướng dẫn đăng tin</Link></li>
              <li><Link href="/an-toan-giao-dich">An toàn giao dịch</Link></li>
              <li><Link href="/quy-dinh-dang-tin">Quy định đăng tin</Link></li>
              <li><Link href="/dispute-resolution">Báo cáo vi phạm</Link></li>
              <li><Link href="/lien-he">Liên hệ hỗ trợ</Link></li>
            </ul>
          </div>

          {/* COL 4: VỀ TẤT TẦN TẬT */}
          <div className="footer-col">
            <h4 className="footer-heading">Về Tất Tần Tật</h4>
            <ul className="footer-links">
              <li><Link href="/gioi-thieu">Giới thiệu</Link></li>
              <li><Link href="/lien-he">Liên hệ</Link></li>
              <li><Link href="/dieu-khoan">Điều khoản sử dụng</Link></li>
              <li><Link href="/privacy">Chính sách bảo mật</Link></li>
              <li><Link href="/regulations">Quy chế hoạt động</Link></li>
              <li><Link href="/dispute-resolution">Giải quyết khiếu nại</Link></li>
            </ul>
          </div>

          {/* COL 5: TẢI APP & SOCIAL */}
          <div className="footer-col app-col">
            <h4 className="footer-heading">Tải ứng dụng</h4>
            <p className="app-subtitle">Mua bán thuận tiện hơn trên điện thoại.</p>

            <div className="app-badges">
              <a className="app-store-btn" href="https://apps.apple.com/vn/app/t%E1%BA%A5t-t%E1%BA%A7n-t%E1%BA%ADt-mua-nhanh-b%C3%A1n-g%E1%BB%8Dn/id6819581261?l=vi" target="_blank" rel="noopener noreferrer" aria-label="Tải ứng dụng trên App Store" style={{ textDecoration: 'none', color: 'inherit' }}>
                <span className="app-icon"></span>
                <div>
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </div>
              </a>
              <a className="app-store-btn" href="https://play.google.com/store/apps/details?id=com.tattantat.app&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" aria-label="Tải ứng dụng trên Google Play" style={{ textDecoration: 'none', color: 'inherit' }}>
                <span className="app-icon">▶</span>
                <div>
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </div>
              </a>
            </div>

            <div className="footer-contact">
              <h5 className="social-heading">Liên hệ</h5>
              <p><b>Email:</b> <a href="mailto:hotro@tattantat.vn">hotro@tattantat.vn</a></p>
              <p><b>CSKH:</b> <a href="tel:02563577988">(0256) 35779 888</a></p>
              <p><b>Địa chỉ:</b> 80 Lê Công Miễn, Phường Quy Nhơn Nam, Tỉnh Gia Lai, Việt Nam.</p>
            </div>
          </div>
        </div>

        {/* MOBILE COMPACT FOOTER (REQ 7) */}
        <div className="mobile-only-footer">
          <div className="mobile-footer-top">
            <Link href="/" className="footer-logo-link">
              <img src="/assets/logo.png" alt="Tất Tần Tật" className="footer-logo" />
            </Link>
            <p className="footer-slogan">Mua bán mọi thứ, gần bạn.</p>
          </div>

          {/* 4 MENU LINKS IN 2x2 GRID */}
          <div className="mobile-footer-grid-2x2">
            <Link href="/gioi-thieu">Về Tất Tần Tật</Link>
            <Link href="/privacy">Chính sách bảo mật</Link>
            <Link href="/regulations">Quy chế hoạt động</Link>
            <Link href="/dispute-resolution">Giải quyết tranh chấp</Link>
          </div>

          <div className="mobile-footer-badges">
            <div className="app-badges" style={{ justifyContent: 'center', marginBottom: 12 }}>
              <a className="app-store-btn" href="https://apps.apple.com/vn/app/t%E1%BA%A5t-t%E1%BA%A7n-t%E1%BA%ADt-mua-nhanh-b%C3%A1n-g%E1%BB%8Dn/id6819581261?l=vi" target="_blank" rel="noopener noreferrer" aria-label="Tải ứng dụng trên App Store" style={{ padding: '6px 12px', textDecoration: 'none', color: 'inherit' }}>
                <span className="app-icon" style={{ fontSize: 16 }}></span>
                <div><small style={{ fontSize: 8 }}>Download on</small><strong style={{ fontSize: 11 }}>App Store</strong></div>
              </a>
              <a className="app-store-btn" href="https://play.google.com/store/apps/details?id=com.tattantat.app&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" aria-label="Tải ứng dụng trên Google Play" style={{ padding: '6px 12px', textDecoration: 'none', color: 'inherit' }}>
                <span className="app-icon" style={{ fontSize: 14 }}>▶</span>
                <div><small style={{ fontSize: 8 }}>GET IT ON</small><strong style={{ fontSize: 11 }}>Google Play</strong></div>
              </a>
            </div>

            <Link href="/regulations" className="bocongthuong-badge" style={{ margin: '0 auto', textDecoration: 'none' }}>
              <div className="bct-icon"><Ic i={BadgeCheck} tone="inherit" style={{margin:0}}/></div>
              <div>
                <strong>ĐÃ THÔNG BÁO</strong>
                <span>BỘ CÔNG THƯƠNG</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* CHÍNH SÁCH VÀ QUY CHẾ + THÔNG TIN CHỦ QUẢN (theo NĐ 248/2026/NĐ-CP) */}
      <div className="shell footer-policies" style={{ padding: '16px 0', borderTop: '1px solid rgba(148,163,184,.35)', fontSize: 13 }}>
        <strong style={{ display: 'block', marginBottom: 8 }}>Chính sách và quy chế</strong>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px' }}>
          {POLICIES.map(p => <Link key={p.href} href={p.href}>{p.title.replace('Chính sách tiếp nhận và giải quyết khiếu nại', 'Giải quyết khiếu nại')}</Link>)}
          <Link href="/dieu-khoan">Điều khoản sử dụng</Link>
          <Link href="/quy-dinh-dang-tin">Quy định đăng tin</Link>
        </div>
        <p style={{ margin: '10px 0 0', lineHeight: 1.6 }}>
          Chủ quản sàn: <b>{COMPANY.name}</b> · MST {COMPANY.taxCode} · Trụ sở: {COMPANY.address} · Người đại diện: {COMPANY.representative} ({COMPANY.position})
        </p>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <div className="shell footer-bottom-inner">
          <span>© 2026 Tất Tần Tật · Công ty TNHH Công nghệ & Dịch vụ NINOTEK. Mọi quyền được bảo lưu.</span>
          <span className="domain-text">www.tattantat.vn</span>
        </div>
      </div>
    </footer>
  );
}
