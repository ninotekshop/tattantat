import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { NotificationsService } from '../account/notifications.service';
import { DatabaseService } from '../database/database.service';

/**
 * Nhắc người bán cập nhật tin đang hiển thị quá 30 ngày chưa chỉnh sửa (giá, tình trạng còn hàng).
 * Không ẩn tin; mỗi tin tối đa một lần nhắc mỗi 30 ngày.
 */
@Injectable()
export class StaleListingReminderService implements OnModuleInit, OnModuleDestroy {
  private readonly log = new Logger('StaleListingReminder');
  private timer?: NodeJS.Timeout;
  constructor(private readonly db: DatabaseService, private readonly notifications: NotificationsService) {}

  onModuleInit() {
    if (process.env.STALE_LISTING_REMINDER === 'false') return;
    setTimeout(() => void this.runSafely(), 90_000).unref();
    this.timer = setInterval(() => void this.runSafely(), 6 * 3_600_000);
    this.timer.unref();
  }
  onModuleDestroy() { if (this.timer) clearInterval(this.timer); }
  private async runSafely() { try { await this.run(); } catch (e) { this.log.warn('Không chạy được nhắc cập nhật tin: ' + (e instanceof Error ? e.message : String(e))); } }

  async run(): Promise<number> {
    const locked = await this.db.transaction(async c => (await c.query(`SELECT pg_try_advisory_xact_lock(hashtext('stale-listing-reminder')) AS ok`)).rows[0].ok as boolean);
    if (!locked) return 0;
    const rows = (await this.db.query(`
      SELECT p.id::text AS id, p.seller_id::text AS uid, p.title
      FROM products p
      WHERE p.status='ACTIVE' AND p.deleted_at IS NULL AND p.updated_at < NOW()-interval '30 days'
        AND NOT EXISTS (SELECT 1 FROM notifications n WHERE n.type='LISTING_STALE' AND n.reference_id::text=p.id::text AND n.created_at > NOW()-interval '30 days')
      ORDER BY p.updated_at LIMIT 200`)).rows;
    for (const r of rows) {
      await this.notifications.create(r.uid, 'LISTING_STALE', 'Tin đăng cần cập nhật', `Tin “${r.title}” đã hơn 30 ngày chưa cập nhật. Hãy kiểm tra giá, tình trạng còn hàng hoặc gỡ tin nếu đã bán.`, 'PRODUCT', r.id).catch(() => undefined);
    }
    if (rows.length) this.log.log(`Đã nhắc cập nhật ${rows.length} tin đăng.`);
    return rows.length;
  }
}
