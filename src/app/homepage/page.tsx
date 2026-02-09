import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'VictimAdvocate - Justicia con Compasión | Abogacía Especializada en Víctimas',
  description: 'Representación legal especializada para víctimas de violencia doméstica, agresión sexual y acoso laboral. Consulta gratuita 24/7. Tu voz importa, tu justicia es nuestra misión.',
};

export default function Homepage() {
  return <HomepageInteractive />;
}