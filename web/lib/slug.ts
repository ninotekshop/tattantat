/** Đường dẫn tin đăng thân thiện SEO: /products/<tên-không-dấu>-<8 ký tự đầu của mã> */
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function slugify(text: string | null | undefined, max = 80): string {
  const s = String(text ?? '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (s.length <= max) return s;
  return s.slice(0, max).replace(/-[^-]*$/, '').replace(/^-+|-+$/g, '') || s.slice(0, max);
}

/** Đoạn cuối của đường dẫn: "dji-pocket-4-0fe789f6" (không có tiêu đề thì dùng mã đầy đủ). */
export function productSegment(p: { id: string; title?: string | null }): string {
  const id = String(p.id);
  const slug = slugify(p.title);
  return slug && UUID.test(id) ? `${slug}-${id.slice(0, 8).toLowerCase()}` : id;
}

export function productPath(p: { id: string; title?: string | null }): string {
  return '/products/' + productSegment(p);
}

/** Từ tham số URL (UUID đầy đủ hoặc "tên-mã8") lấy ra khóa tra cứu gửi lên API. */
export function productKey(param: string): string {
  const v = decodeURIComponent(String(param || '')).trim();
  if (UUID.test(v)) return v;
  const m = v.match(/(?:^|-)([0-9a-f]{8})$/i);
  return m ? m[1].toLowerCase() : v;
}

/** Cửa hàng/người bán: /cua-hang/<ten-khong-dau>-<8 ký tự đầu của mã> */
export function shopSegment(s: { id: string; name?: string | null }): string {
  const id = String(s.id);
  const slug = slugify(s.name, 40);
  return slug && UUID.test(id) ? `${slug}-${id.slice(0, 8).toLowerCase()}` : id;
}
export const shopPath = (s: { id: string; name?: string | null }) => '/cua-hang/' + shopSegment(s);
export const shopKey = productKey;
