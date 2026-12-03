import { videoEmbed, type VideoEmbed } from '../listings/listing-domain';
import { avatarThumb } from '../storage/avatar';
import { BadRequestException, Injectable, NotFoundException, Optional } from '@nestjs/common';
import { ModerationPolicyService } from '../moderation/moderation-policy.service';
import { DatabaseService } from '../database/database.service';
import { CreateProductDto, UpdateProductDto } from './dto/products.dto';
import { ModerationService } from '../admin/moderation.service';
import { randomUUID } from 'crypto';
import { compactLocation, convertAddress } from '../geo/vn-merge';

type ProductRow = { id: string; title: string; price: string; address: string | null; created_at: string; seller_id?: string; seller_name: string; is_featured?: boolean; seller_avatar?: string | null; seller_verified?: boolean; image_url: string | null; description?: string | null; condition?: string; category_id?: number; status?: string; listing_price_mode?:string; listing_id?:string|null };

@Injectable()
export class ProductsService {
  constructor(
    private readonly database: DatabaseService,
    private readonly moderation: ModerationService,
    @Optional() private readonly policy?: ModerationPolicyService,
  ) {}

  async categories() { return this.envelope((await this.database.query('SELECT id, name, slug, icon_url FROM categories WHERE status = $1 ORDER BY sort_order, name', ['ACTIVE'])).rows); }

  async list(query?: string, categoryId?: number, viewerId?: string) {
    if (categoryId !== undefined && (!Number.isSafeInteger(categoryId) || categoryId < 1)) {
      throw new BadRequestException('Danh mục không hợp lệ');
    }
    const result = await this.database.query<ProductRow>(
      `SELECT p.id, p.title, p.price::text, p.address, p.created_at, p.status::text, p.seller_id, p.listing_price_mode, p.sale_price::text AS sale_price, p.is_featured AS is_featured, (COALESCE(u.is_verified,false) AND COALESCE(u.phone_verified,false)) AS seller_verified, u.full_name AS seller_name, CASE WHEN u.avatar_url LIKE 'data:%' THEN NULL ELSE u.avatar_url END AS seller_avatar,
       (SELECT url FROM product_images WHERE product_id = p.id ORDER BY sort_order LIMIT 1) AS image_url,
       EXISTS(SELECT 1 FROM listings lv WHERE lv.product_id=p.id AND (CASE WHEN jsonb_typeof(lv.published_snapshot->'data'->'videos')='array' THEN jsonb_array_length(lv.published_snapshot->'data'->'videos')>0 ELSE false END OR CASE WHEN jsonb_typeof(lv.published_snapshot->'data'->'videoLinks')='array' THEN jsonb_array_length(lv.published_snapshot->'data'->'videoLinks')>0 ELSE false END)) AS has_video
       FROM products p JOIN users u ON u.id = p.seller_id
       WHERE p.status = 'ACTIVE' AND p.deleted_at IS NULL AND ($1 = '' OR p.title ILIKE '%' || $1 || '%')
         AND ($2::bigint IS NULL OR p.category_id IN (WITH RECURSIVE tree AS (SELECT id FROM categories WHERE id=$2::bigint UNION SELECT c.id FROM categories c JOIN tree t ON c.parent_id=t.id) SELECT id FROM tree))
         AND NOT EXISTS (SELECT 1 FROM user_blocks b WHERE $3::uuid IS NOT NULL AND ((b.blocker_id=$3::uuid AND b.blocked_id=p.seller_id) OR (b.blocker_id=p.seller_id AND b.blocked_id=$3::uuid)))
       ORDER BY p.is_featured DESC, p.published_at DESC LIMIT 50`, [query?.trim() ?? '', categoryId ?? null, viewerId ?? null],
    );
    return this.envelope(result.rows.map((row) => this.productPayload(row)));
  }

  private readonly seenViews = new Map<string, number>();
  /** Đếm lượt xem: mỗi người/thiết bị tối đa 1 lần / 30 phút cho một tin, không tính chủ tin. */
  private countView(productId: string, sellerId: string | undefined, viewerKey: string) {
    if (!viewerKey || sellerId === viewerKey) return;
    const key = `${productId}:${viewerKey}`; const now = Date.now();
    if ((this.seenViews.get(key) ?? 0) > now - 30 * 60_000) return;
    if (this.seenViews.size > 20_000) this.seenViews.clear();
    this.seenViews.set(key, now);
    void this.database.query('UPDATE products SET view_count=view_count+1 WHERE id=$1', [productId]).catch(() => undefined);
  }

  /** Cho phép mở tin bằng mã ngắn 8 ký tự đầu của UUID (dùng trong đường dẫn thân thiện SEO). */
  private async resolveProductId(id: string): Promise<string> {
    if (!/^[0-9a-f]{8}$/i.test(id)) return id;
    const r = await this.database.query<{ id: string }>(`SELECT id FROM products WHERE id::text LIKE $1 AND deleted_at IS NULL ORDER BY created_at LIMIT 1`, [id.toLowerCase() + '%']);
    return r.rows[0]?.id ?? id;
  }

  async detail(rawId: string, viewerId?: string, viewerKey?: string) {
    const id = await this.resolveProductId(rawId);
    const result = await this.database.query<ProductRow & { images: string[] }>(
      `SELECT p.id, p.title, p.price::text, p.address, p.created_at, p.status::text, p.seller_id, p.description,
       CASE WHEN EXISTS(SELECT 1 FROM listings lc WHERE lc.product_id=p.id) THEN (SELECT lc.published_snapshot->'data'->>'condition' FROM listings lc WHERE lc.product_id=p.id LIMIT 1) ELSE p.condition::text END AS condition,
       p.category_id, p.listing_price_mode, p.sale_price::text AS sale_price, (SELECT l.id FROM listings l WHERE l.product_id=p.id) AS listing_id, p.is_featured AS is_featured, (COALESCE(u.is_verified,false) AND COALESCE(u.phone_verified,false)) AS seller_verified, u.full_name AS seller_name, CASE WHEN u.avatar_url LIKE 'data:%' THEN NULL ELSE u.avatar_url END AS seller_avatar,
       (SELECT url FROM product_images WHERE product_id = p.id ORDER BY sort_order LIMIT 1) AS image_url,
       COALESCE((SELECT jsonb_agg(url ORDER BY sort_order) FROM product_images WHERE product_id = p.id), '[]'::jsonb) AS images,
       COALESCE((SELECT lc.published_snapshot->'data'->'videos' FROM listings lc WHERE lc.product_id=p.id LIMIT 1), '[]'::jsonb) AS video_ids,
       COALESCE((SELECT lc.published_snapshot->'data'->'videoLinks' FROM listings lc WHERE lc.product_id=p.id LIMIT 1), '[]'::jsonb) AS video_links,
       EXISTS(SELECT 1 FROM listings lv WHERE lv.product_id=p.id AND (CASE WHEN jsonb_typeof(lv.published_snapshot->'data'->'videos')='array' THEN jsonb_array_length(lv.published_snapshot->'data'->'videos')>0 ELSE false END OR CASE WHEN jsonb_typeof(lv.published_snapshot->'data'->'videoLinks')='array' THEN jsonb_array_length(lv.published_snapshot->'data'->'videoLinks')>0 ELSE false END)) AS has_video
       FROM products p JOIN users u ON u.id = p.seller_id
       WHERE p.id = $1 AND (p.status = 'ACTIVE' OR p.seller_id = $2::uuid) AND p.deleted_at IS NULL
         AND NOT EXISTS (SELECT 1 FROM user_blocks b WHERE $2::uuid IS NOT NULL AND ((b.blocker_id=$2::uuid AND b.blocked_id=p.seller_id) OR (b.blocker_id=p.seller_id AND b.blocked_id=$2::uuid)))`, [id, viewerId ?? null],
    );
    if (!result.rows[0]) throw new NotFoundException('Không tìm thấy sản phẩm');
    this.countView(id, result.rows[0].seller_id, viewerId ?? viewerKey ?? '');
    const views = await this.database.query<{ v: string }>('SELECT COALESCE(view_count,0)::text AS v FROM products WHERE id=$1', [id]).then((r) => r.rows[0]?.v ?? '0').catch(() => '0');
    return this.envelope(this.productPayload({ ...result.rows[0], view_count: views } as any));
  }

  async mine(userId: string) {
    const result = await this.database.query<ProductRow>(`SELECT p.id,p.title,p.price::text,p.address,p.created_at,p.status::text,p.seller_id,p.listing_price_mode, p.sale_price::text AS sale_price,(SELECT l.id FROM listings l WHERE l.product_id=p.id) AS listing_id,p.is_featured AS is_featured, (COALESCE(u.is_verified,false) AND COALESCE(u.phone_verified,false)) AS seller_verified, u.full_name AS seller_name, CASE WHEN u.avatar_url LIKE 'data:%' THEN NULL ELSE u.avatar_url END AS seller_avatar,(SELECT url FROM product_images WHERE product_id=p.id ORDER BY sort_order LIMIT 1) AS image_url FROM products p JOIN users u ON u.id=p.seller_id WHERE p.seller_id=$1 AND p.deleted_at IS NULL ORDER BY p.created_at DESC`, [userId]);
    return this.envelope(result.rows.map((row) => this.productPayload(row)));
  }

  async create(sellerId: string, body: CreateProductDto) {
    for (const key of body.imageKeys) if (!/^[a-zA-Z0-9_./-]+$/.test(key)) throw new BadRequestException('Đường dẫn ảnh không hợp lệ');

    // Closed Marketplace Moderation Check
    const modResult = this.moderation.evaluate(body.title, body.description || '', body.price);
    if (modResult.action === 'NEEDS_CHANGES') {
      throw new BadRequestException({
        success: false,
        errorCode: 'CONTACT_INFO_DETECTED',
        message: modResult.reasons[0]?.message || 'Tin đăng chứa thông tin liên hệ ngoài Tất Tần Tật. Vui lòng xóa SĐT/Zalo/email/link ngoài để tiếp tục.',
      });
    } else if (modResult.action === 'REJECT') {
      throw new BadRequestException({
        success: false,
        errorCode: 'PROHIBITED_CONTENT',
        message: modResult.reasons[0]?.message || 'Nội dung tin đăng vi phạm tiêu chuẩn cộng đồng.',
      });
    }

    // Nếu có chính sách do Admin cấu hình thì dùng chính sách đó để quyết định duyệt tự động hay thủ công.
    const policyDecision = this.policy ? await this.policy.decide({ sellerId, categoryId: body.categoryId == null ? null : String(body.categoryId), title: body.title, description: body.description, price: body.price }) : null;
    if (policyDecision && (policyDecision.action === 'NEEDS_CHANGES' || policyDecision.action === 'REJECT')) {
      throw new BadRequestException({ success: false, errorCode: policyDecision.code, message: policyDecision.reasons[0] || 'Nội dung tin đăng không hợp lệ.' });
    }
    const initialStatus = policyDecision ? (policyDecision.action === 'PENDING_REVIEW' ? 'PENDING_REVIEW' : 'ACTIVE') : (modResult.action === 'AUTO_APPROVE' ? 'ACTIVE' : 'PENDING_REVIEW');

    const id = await this.database.transaction(async (client) => {
      const seller = await client.query('SELECT id FROM users WHERE id=$1 FOR UPDATE', [sellerId]);
      if (!seller.rows[0]) throw new BadRequestException('Người bán không hợp lệ');
      const plan = await client.query<{ max_listings: number | null }>(
        `SELECT s.max_listings_snapshot AS max_listings FROM subscriptions s
         WHERE s.seller_id=$1 AND s.status='ACTIVE' AND (s.ends_at IS NULL OR s.ends_at>NOW())
         ORDER BY s.created_at DESC LIMIT 1`, [sellerId],
      );
      const maxListings = plan.rows[0]?.max_listings ?? 10;
      if (maxListings !== null) {
        const current = await client.query<{ count: string }>(`SELECT count(*)::text AS count FROM products WHERE seller_id=$1 AND status IN ('DRAFT','PENDING_REVIEW','ACTIVE','RESERVED')`, [sellerId]);
        if (Number(current.rows[0].count) >= maxListings) throw new BadRequestException('Bạn đã đạt giới hạn tin đăng của gói hiện tại');
      }
      const category = await client.query('SELECT id FROM categories WHERE id = $1 AND status = $2', [body.categoryId, 'ACTIVE']);
      if (!category.rows[0]) throw new BadRequestException('Danh mục không hợp lệ');
      const slug = `${this.slugify(body.title)}-${randomUUID().slice(0, 8)}`;
      const created = await client.query<{ id: string }>(
        `INSERT INTO products (seller_id, category_id, title, slug, description, price, condition, status, published_at) VALUES ($1,$2,$3,$4,$5,$6,$7::product_condition,$8::product_status,NOW()) RETURNING id`,
        [sellerId, body.categoryId, body.title.trim(), slug, body.description?.trim() ?? null, body.price, body.condition, initialStatus],
      );
      for (const [index, key] of body.imageKeys.entries()) {
        const url = `${process.env.SUPABASE_URL}/storage/v1/object/public/product-images/${key}`;
        await client.query('INSERT INTO product_images (product_id, url, sort_order) VALUES ($1,$2,$3)', [created.rows[0].id, url, index]);
      }
      return created.rows[0].id;
    });
    return this.envelope({ id, status: initialStatus });
  }

  async setVisibility(sellerId: string, productId: string, status: 'ACTIVE' | 'HIDDEN' | 'SOLD') {
    const updated = await this.database.query<ProductRow>(
      `UPDATE products SET status=$3::product_status, updated_at=NOW()
       WHERE id=$1 AND seller_id=$2 AND deleted_at IS NULL AND status IN ('ACTIVE','HIDDEN')
       RETURNING id,title,price::text,address,created_at,status::text`,
      [productId, sellerId, status],
    );
    if (!updated.rows[0]) throw new NotFoundException('Tin đăng không tồn tại hoặc không thể thay đổi trạng thái');
    if (status === 'SOLD') {
      await this.database.query(
        `INSERT INTO notifications(user_id,type,title,content,reference_type,reference_id)
         SELECT f.user_id,'FAVORITE_SOLD','Tin bạn lưu đã bán','“'||p.title||'” đã có người mua.','PRODUCT',p.id
         FROM favorites f JOIN products p ON p.id=f.product_id WHERE f.product_id=$1 AND f.user_id<>$2`,
        [productId, sellerId],
      ).catch(() => undefined);
    }
    return this.envelope({ id: updated.rows[0].id, status: updated.rows[0].status });
  }

  async update(sellerId: string, productId: string, body: UpdateProductDto) {
    for (const key of body.imageKeys ?? []) if (!/^[a-zA-Z0-9_./-]+$/.test(key)) throw new BadRequestException('Đường dẫn ảnh không hợp lệ');

    if (body.title || body.description) {
      const modResult = this.moderation.evaluate(body.title || '', body.description || '', body.price);
      if (modResult.action === 'NEEDS_CHANGES') {
        throw new BadRequestException({
          success: false,
          errorCode: 'CONTACT_INFO_DETECTED',
          message: modResult.reasons[0]?.message || 'Tin đăng chứa thông tin liên hệ ngoài Tất Tần Tật. Vui lòng xóa SĐT/Zalo/email/link ngoài để tiếp tục.',
        });
      }
    }

    const result = await this.database.transaction(async (client) => {
      if (body.categoryId) {
        const category = await client.query('SELECT id FROM categories WHERE id=$1 AND status=$2', [body.categoryId, 'ACTIVE']);
        if (!category.rows[0]) throw new BadRequestException('Danh mục không hợp lệ');
      }
      const updated = await client.query<ProductRow>(
        `UPDATE products SET title=COALESCE($3,title),price=COALESCE($4,price),description=COALESCE($5,description),
         condition=COALESCE($6::product_condition,condition),category_id=COALESCE($7,category_id),updated_at=NOW()
         WHERE id=$1 AND seller_id=$2 AND status IN ('ACTIVE','HIDDEN') AND deleted_at IS NULL
           AND NOT EXISTS (SELECT 1 FROM listings l WHERE l.product_id=products.id)
         RETURNING id,title,price::text,address,created_at,status::text`,
        [productId,sellerId,body.title?.trim() ?? null,body.price ?? null,body.description?.trim() ?? null,body.condition ?? null,body.categoryId ?? null],
      );
      if (!updated.rows[0]) throw new NotFoundException('Tin đăng không thể chỉnh sửa');
      if (body.imageKeys) {
        await client.query('DELETE FROM product_images WHERE product_id=$1', [productId]);
        for (const [sortOrder,key] of body.imageKeys.entries()) await client.query('INSERT INTO product_images(product_id,url,sort_order) VALUES($1,$2,$3)', [productId, `${process.env.SUPABASE_URL}/storage/v1/object/public/product-images/${key}`, sortOrder]);
      }
      return updated.rows[0];
    });
    return this.envelope(this.productPayload(result));
  }

  private productPayload(row: ProductRow & { images?: string[] }) {
    const videoIds = Array.isArray((row as any).video_ids) ? ((row as any).video_ids as string[]) : [];
    const prefix = process.env.API_PREFIX ?? 'api/v1';
    const rawLinks = (row as any).video_links;
    const videoLinks = (Array.isArray(rawLinks) ? rawLinks : []).map((l: unknown) => videoEmbed(l)).filter((v): v is VideoEmbed => !!v).slice(0, 3);
    return {
      id: row.id,
      viewCount: Number((row as any).view_count ?? 0),
      title: row.title,
      price: row.price,
      priceMode: row.listing_price_mode ?? 'FIXED',
      salePrice: (row as any).sale_price ?? null,
      listingId: row.listing_id ?? null,
      location: (row.address ? (compactLocation(row.address) ?? convertAddress(row.address) ?? row.address) : null) ?? 'Chưa cập nhật',
      postedAt: row.created_at,
      sellerId: row.seller_id ?? '',
      sellerName: row.seller_name,
      isFeatured: !!row.is_featured,
      sellerVerified: !!row.seller_verified,
      sellerAvatar: avatarThumb(row.seller_avatar),
      imageUrl: row.image_url ?? '',
      images: row.images && row.images.length > 0 ? row.images : (row.image_url ? [row.image_url] : []),
      hasVideo: !!(row as any).has_video || videoIds.length > 0 || videoLinks.length > 0,
      videoLinks,
      videos: row.listing_id ? videoIds.filter(v => typeof v === 'string').map(v => `/${prefix}/listings/${row.listing_id}/media/${v}`) : [],
      description: row.description ?? null,
      condition: row.condition ?? null,
      categoryId: row.category_id ?? null,
      status: row.status ?? 'ACTIVE'
    };
  }
  private envelope<T>(data: T) { return { success: true, data, message: null, errorCode: null }; }
  private slugify(value: string) { return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
}
