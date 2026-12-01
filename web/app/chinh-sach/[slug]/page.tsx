import { notFound } from 'next/navigation';
import { PolicyPage, policyMeta } from '../../../components/PolicyPage';
import { EXTRA_POLICIES } from '../../../lib/policies';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return EXTRA_POLICIES.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const policy = EXTRA_POLICIES.find(p => p.slug === slug);
  return policy ? policyMeta(policy) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const policy = EXTRA_POLICIES.find(p => p.slug === slug);
  if (!policy) notFound();
  return <PolicyPage policy={policy} />;
}
