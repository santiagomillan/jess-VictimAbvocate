import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AboutInteractive from './components/AboutInteractive';

export const metadata: Metadata = {
  title: 'Sobre Nosotros - VictimAdvocate',
  description: 'Conozca a la Dra. María Elena Rodríguez, abogada especializada en defensa de víctimas con más de 15 años de experiencia. Descubra su historia personal, credenciales profesionales y compromiso con la justicia compasiva.',
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <AboutInteractive />
      </main>
    </>
  );
}