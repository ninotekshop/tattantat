import { PolicyPage, policyMeta } from '../../components/PolicyPage';
import { POLICIES } from '../../lib/policies';

const policy = POLICIES.find(p => p.slug === 'privacy')!;
export const metadata = policyMeta(policy);

export default function Page() {
  return <PolicyPage policy={policy} />;
}
