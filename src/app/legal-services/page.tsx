import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import LegalServicesInteractive from './components/LegalServicesInteractive';

export const metadata: Metadata = {
  title: 'Legal Services - VictimAdvocate',
  description: 'Specialized legal advocacy across five core practice areas: domestic violence, sexual assault, workplace harassment, personal injury, and criminal victim rights. Compassionate, trauma-informed representation for survivors.',
};

export default function LegalServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <LegalServicesInteractive />
      </main>
    </>
  );
}