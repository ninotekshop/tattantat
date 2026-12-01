import Link from 'next/link';
import { POLICIES, type Policy } from '../lib/policies';

const h3 = { fontSize: 17, fontWeight: 700, color: '#0f172a', margin: '8px 0 4px 0' } as const;
const list = { paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 } as const;

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <main className="shell" style={{ marginTop: 24, marginBottom: 48 }}>
      <nav style={{ fontSize: 13.5, color: '#64748b', marginBottom: 16 }}>
        <Link href="/" style={{ color: '#475569', textDecoration: 'none' }}>Trang chủ</Link> / <span style={{ color: '#00a65a', fontWeight: 600 }}>{policy.title}</span>
      </nav>
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap', justifyContent: 'center' }}>
        <aside className="white-card-box" style={{ padding: 16, width: 250, flex: '0 0 250px' }}>
          <strong style={{ fontSize: 14, color: '#0f172a' }}>Chính sách và quy chế</strong>
          <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5 }}>
            {POLICIES.map(p => (
              <li key={p.href}>
                <Link href={p.href} style={{ color: p.href === policy.href ? '#00a65a' : '#475569', fontWeight: p.href === policy.href ? 700 : 400, textDecoration: 'none' }}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </aside>
        <article className="white-card-box" style={{ padding: '32px 36px', maxWidth: 820, flex: '1 1 480px' }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>{policy.title}</h1>
          <p style={{ fontSize: 13.5, color: '#64748b', marginBottom: 24 }}>{policy.subtitle}</p>
          <section style={{ display: 'flex', flexDirection: 'column', gap: 16, color: '#334155', lineHeight: 1.7, fontSize: 14.5 }}>
            {policy.sections.map((s, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {s.h && <h2 style={h3}>{s.h}</h2>}
                {s.p?.map((t, j) => <p key={j}>{t}</p>)}
                {s.ul && <ul style={list}>{s.ul.map((t, j) => <li key={j}>{t}</li>)}</ul>}
              </div>
            ))}
          </section>
        </article>
      </div>
    </main>
  );
}

export function policyMeta(policy: Policy) {
  return { title: `${policy.title} - Tất Tần Tật`, description: policy.description };
}
