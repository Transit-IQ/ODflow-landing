import { LegalPage } from '../components/legal/LegalPage';
import { termsOfUse } from '../content/legal';

export function Terms() {
  return <LegalPage document={termsOfUse} />;
}
