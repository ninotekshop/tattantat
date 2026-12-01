import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { BadgeCheck, Star } from 'lucide-react';
import { ProductCard } from '../../../components/MarketplaceHome';
import { ShareButtons } from '../../../components/ShareButtons';
import { serverApiGet, siteUrl } from '../../../lib/seo-landing';
import { shopKey, shopPath, shopSegment } from '../../../lib/slug';
import type { Product } from '../../../lib/api';

type Shop = { id: string; name: string; avatarUrl: string | null; verified: boolean; joinedAt: string; activeListings: number };
type Props = { params: Promise<{ slug: string }> };
const getShop = (slug: string) => serverApiGet<Shop>('/shops/' + encodeURIComponent(shopKey(slug)), 300);

function joined(iso: string) {
  const months = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / (30 * 86_400_000)));
  return months < 1 ? 'Mới tham gia' : months < 12 ? `Đã tham gia ${months} tháng` : `Đã tham gia ${Math.floor(months / 12)} năm`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const shop = await getShop((await params).slug);
  if (!shop) return { title: 'Cửa hàng | Tất Tần Tật', robots: { index: false } };
  const title = `${shop.name} - ${shop.activeListings} tin đang bán | Tất Tần Tật`;
  const description = `Xem ${shop.activeListings} tin đang bán của ${shop.name} trên Tất Tần Tật. ${joined(shop.joinedAt)}. Chat trực tiếp, thanh toán đảm bảo.`;
  const url = siteUrl() + shopPath(shop);
  return { title, description, alternates: { canonical: url }, robots: shop.activeListings > 0 ? undefined : { index: false, follow: true }, openGraph: { title, description, url, type: 'website', siteName: 'Tất Tần Tật', locale: 'vi_VN', images: shop.avatarUrl ? [shop.avatarUrl] : undefined } };
}

export default async function ShopPage({ params }: Props) {
  const slug = (await params).slug;
  const shop = await getShop(slug);
  if (!shop) notFound();
  if (slug !== shopSegment(shop)) permanentRedirect(shopPath(shop));
  const res = await serverApiGet<{ items: Product[]; total: number }>(`/search/products?sellerId=${shop.id}&limit=48&sort=new`, 120);
  const items = res?.items ?? [];
  const ld = { '@context': 'https://schema.org', '@type': 'Store', name: shop.name, url: siteUrl() + shopPath(shop), image: shop.avatarUrl || undefined };
  return <main className="shell" style={{ marginTop: 24, marginBottom: 48 }}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    <nav style={{ fontSize: 13.5, color: '#64748b', marginBottom: 16 }}>
      <Link href="/" style={{ color: '#475569', textDecoration: 'none' }}>Trang chủ</Link> / <span style={{ color: '#00a65a', fontWeight: 600 }}>Cửa hàng {shop.name}</span>
    </nav>
    <section className="white-card-box" style={{ padding: 20, display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap', marginBottom: 18 }}>
      {shop.avatarUrl
        ? <img src={shop.avatarUrl} alt={shop.name} style={{ width: 84, height: 84, borderRadius: '50%', objectFit: 'cover' }} />
        : <div style={{ width: 84, height: 84, borderRadius: '50%', background: '#e6f6ed', display: 'grid', placeItems: 'center', fontSize: 32, fontWeight: 800, color: '#00a65a' }}>{shop.name.slice(0, 1).toUpperCase()}</div>}
      <div style={{ flex: '1 1 260px' }}>
        <h1 style={{ margin: 0, fontSize: 24 }}>{shop.name} {shop.verified && <span style={{ fontSize: 12, background: '#dff3e6', color: '#137a4a', borderRadius: 10, padding: '2px 9px', verticalAlign: 'middle' }}><BadgeCheck size={13} style={{ verticalAlign: '-2px' }} /> Đã xác thực</span>}</h1>
        <p style={{ margin: '6px 0', color: '#64748b', fontSize: 14 }}>{joined(shop.joinedAt)} · {shop.activeListings} tin đang bán</p>
        <Link href={`/sellers/${shop.id}`} style={{ color: '#007c4b', fontWeight: 700, fontSize: 14, textDecoration: 'none' }}><Star size={14} style={{ verticalAlign: '-2px' }} /> Xem đánh giá và độ tin cậy</Link>
      </div>
      <ShareButtons path={shopPath(shop)} title={`${shop.name} trên Tất Tần Tật`} />
    </section>
    {items.length === 0
      ? <p style={{ color: '#71817b' }}>Cửa hàng hiện chưa có tin đang bán.</p>
      : <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 14 }}>
          {items.map(p => <ProductCard key={p.id} product={p} viewMode="GRID_4" />)}
        </div>}
  </main>;
}
