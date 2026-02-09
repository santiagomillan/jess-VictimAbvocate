'use client';

import { useEffect, useState } from 'react';
import HeroSection from './HeroSection';
import PersonalStory from './PersonalStory';
import Credentials from './Credentials';
import Timeline from './Timeline';
import CommunityInvolvement from './CommunityInvolvement';
import ValuesSection from './ValuesSection';
import Testimonials from './Testimonials';
import ContactCTA from './ContactCTA';

interface Attorney {
  name: string;
  title: string;
  image: string;
  alt: string;
  quote: string;
}

interface Story {
  title: string;
  paragraphs: string[];
  mission: string;
}

interface Credential {
  id: number;
  category: string;
  items: string[];
  icon: string;
}

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface Partnership {
  id: number;
  name: string;
  description: string;
  logo: string;
  alt: string;
  type: string;
}

interface Value {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export default function AboutInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const attorney: Attorney = {
    name: "Dra. María Elena Rodríguez",
    title: "Abogada Especializada en Defensa de Víctimas",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1faff2fd5-1763296215078.png",
    alt: "Professional portrait of Hispanic woman attorney in navy blazer with warm smile in modern law office",
    quote: "Cada víctima merece ser escuchada, respetada y defendida con toda la fuerza de la ley y la compasión del corazón."
  };

  const story: Story = {
    title: "Por Qué Dedico Mi Vida a la Defensa de Víctimas",
    paragraphs: [
    "Mi compromiso con la defensa de víctimas no comenzó en la facultad de derecho, sino mucho antes, cuando presencié de primera mano el impacto devastador que puede tener la injusticia en la vida de una persona. Crecí en una comunidad donde muchas personas sufrían en silencio, sin saber que tenían derechos o cómo defenderlos. Esa experiencia temprana plantó en mí la semilla de lo que se convertiría en mi vocación de vida.",
    "Durante mis años de formación legal, me di cuenta de que el sistema judicial, aunque diseñado para proteger, a menudo puede ser intimidante y confuso para quienes más lo necesitan. Las víctimas de violencia doméstica, agresión sexual, acoso laboral y otros delitos frecuentemente se sienten perdidas y sin voz. Decidí entonces que mi práctica legal no sería solo sobre ganar casos, sino sobre restaurar la dignidad y el poder a quienes lo habían perdido.",
    "Hace más de 15 años que inicié mi práctica especializada en defensa de víctimas, y cada día reafirmo mi compromiso. He tenido el privilegio de acompañar a cientos de personas en sus momentos más difíciles, ayudándoles no solo a navegar el sistema legal, sino también a reconstruir sus vidas. Para mí, cada caso no es solo un expediente legal, es una historia humana que merece ser contada con respeto y defendida con pasión.",
    "Mi enfoque va más allá de la representación legal tradicional. Creo firmemente en un modelo de defensa integral que considera no solo los aspectos legales del caso, sino también las necesidades emocionales, psicológicas y prácticas de mis clientes. Trabajo en estrecha colaboración con terapeutas, trabajadores sociales y organizaciones comunitarias para asegurar que cada persona reciba el apoyo completo que necesita para sanar y avanzar."],

    mission: "Mi misión es transformar el dolor en poder, el silencio en voz, y la victimización en victoria. Cada cliente que cruza mi puerta no es solo un caso, es una persona valiente que merece justicia, respeto y un futuro mejor. Me comprometo a luchar incansablemente por sus derechos mientras les brindo el apoyo compasivo que necesitan para sanar."
  };

  const credentials: Credential[] = [
  {
    id: 1,
    category: "Educación Legal",
    items: [
    "Licenciada en Derecho, Universidad Complutense de Madrid",
    "Máster en Derecho Penal y Victimología",
    "Especialización en Violencia de Género"],

    icon: "AcademicCapIcon"
  },
  {
    id: 2,
    category: "Certificaciones",
    items: [
    "Certificación en Defensa de Víctimas",
    "Mediación en Conflictos Familiares",
    "Trauma-Informed Legal Practice"],

    icon: "ShieldCheckIcon"
  },
  {
    id: 3,
    category: "Membresías",
    items: [
    "Colegio de Abogados de Madrid",
    "Asociación Nacional de Abogados de Víctimas",
    "Red Europea de Defensa de Derechos Humanos"],

    icon: "BuildingLibraryIcon"
  },
  {
    id: 4,
    category: "Reconocimientos",
    items: [
    "Premio Justicia Social 2024",
    "Abogada del Año en Defensa de Víctimas 2023",
    "Reconocimiento Comunitario por Servicio Legal"],

    icon: "TrophyIcon"
  }];


  const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    year: "2008",
    title: "Inicio de Práctica Legal",
    description: "Fundé mi práctica especializada en defensa de víctimas después de años trabajando en organizaciones de derechos humanos. Desde el primer día, mi enfoque fue crear un espacio seguro donde las víctimas pudieran encontrar no solo representación legal, sino también comprensión y apoyo.",
    icon: "RocketLaunchIcon"
  },
  {
    id: 2,
    year: "2012",
    title: "Expansión de Servicios",
    description: "Amplié mi práctica para incluir un equipo multidisciplinario de profesionales, incluyendo trabajadores sociales y consejeros de trauma. Este modelo integral permitió ofrecer un apoyo más completo a nuestros clientes, abordando no solo sus necesidades legales sino también emocionales.",
    icon: "UserGroupIcon"
  },
  {
    id: 3,
    year: "2016",
    title: "Programa de Educación Comunitaria",
    description: "Lancé un programa de educación comunitaria gratuito para informar a las personas sobre sus derechos como víctimas. Hasta la fecha, hemos capacitado a más de 5,000 personas en comunidades vulnerables, empoderándolas con conocimiento legal esencial.",
    icon: "BookOpenIcon"
  },
  {
    id: 4,
    year: "2019",
    title: "Alianzas Estratégicas",
    description: "Establecí colaboraciones formales con más de 20 organizaciones de apoyo a víctimas, creando una red de recursos integral. Estas alianzas permiten ofrecer a nuestros clientes acceso a servicios de vivienda, empleo, salud mental y apoyo financiero.",
    icon: "HandRaisedIcon"
  },
  {
    id: 5,
    year: "2022",
    title: "Reconocimiento Nacional",
    description: "Recibí el Premio Nacional de Justicia Social por mi trabajo en defensa de víctimas de violencia de género. Este reconocimiento no solo honra mi trabajo, sino también el coraje de todas las personas que he tenido el privilegio de representar.",
    icon: "StarIcon"
  },
  {
    id: 6,
    year: "2024",
    title: "Innovación en Servicios Legales",
    description: "Implementé un portal de cliente seguro y servicios de consulta virtual para hacer la representación legal más accesible. También lancé un programa de asistencia legal de emergencia disponible 24/7 para víctimas en crisis.",
    icon: "ComputerDesktopIcon"
  }];


  const partnerships: Partnership[] = [
  {
    id: 1,
    name: "Centro de Apoyo a Víctimas de Violencia Doméstica",
    description: "Colaboración integral para proporcionar servicios legales y de refugio a víctimas de violencia doméstica, incluyendo representación en órdenes de protección y casos de custodia.",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ad375c8c-1768666175404.png",
    alt: "Logo of domestic violence support center with protective hands symbol",
    type: "Refugio y Apoyo"
  },
  {
    id: 2,
    name: "Red Nacional de Asistencia a Víctimas de Agresión Sexual",
    description: "Asociación para ofrecer representación legal especializada y apoyo emocional a sobrevivientes de agresión sexual, con enfoque en justicia restaurativa.",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_16b5c3aa9-1768666175766.png",
    alt: "Logo of sexual assault support network with supportive community symbol",
    type: "Apoyo Especializado"
  },
  {
    id: 3,
    name: "Fundación para la Justicia Laboral",
    description: "Trabajo conjunto en casos de acoso laboral, discriminación y represalias, proporcionando representación legal y mediación en conflictos laborales.",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1a11125b8-1768666174820.png",
    alt: "Logo of workplace justice foundation with scales of justice symbol",
    type: "Derechos Laborales"
  },
  {
    id: 4,
    name: "Centro de Salud Mental para Víctimas de Trauma",
    description: "Colaboración para integrar servicios de salud mental con representación legal, asegurando un enfoque holístico en la recuperación de víctimas.",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_15b61c0ec-1767162680792.png",
    alt: "Logo of mental health center with healing heart and brain symbol",
    type: "Salud Mental"
  },
  {
    id: 5,
    name: "Asociación de Derechos de Inmigrantes",
    description: "Asistencia legal especializada para víctimas inmigrantes, incluyendo visas U y T, y protección contra deportación para víctimas de delitos.",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_158d89393-1768666174764.png",
    alt: "Logo of immigrant rights association with globe and protective hands",
    type: "Derechos de Inmigrantes"
  },
  {
    id: 6,
    name: "Programa de Asistencia Legal Gratuita",
    description: "Provisión de servicios legales pro bono para víctimas de bajos recursos, asegurando que la justicia sea accesible para todos independientemente de su situación económica.",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1605e714a-1768666175007.png",
    alt: "Logo of free legal aid program with justice scales and helping hands",
    type: "Servicios Pro Bono"
  }];


  const values: Value[] = [
  {
    id: 1,
    title: "Compasión",
    description: "Cada interacción está guiada por empatía genuina y comprensión profunda del dolor que experimentan las víctimas. Creamos un espacio seguro donde las personas pueden compartir sus historias sin juicio.",
    icon: "HeartIcon"
  },
  {
    id: 2,
    title: "Integridad",
    description: "Mantenemos los más altos estándares éticos en cada aspecto de nuestra práctica. La honestidad, transparencia y confidencialidad son fundamentales en todas nuestras relaciones con clientes.",
    icon: "ShieldCheckIcon"
  },
  {
    id: 3,
    title: "Empoderamiento",
    description: "Nuestro objetivo no es solo ganar casos, sino restaurar el sentido de control y dignidad de nuestros clientes. Les proporcionamos las herramientas y el conocimiento para reconstruir sus vidas.",
    icon: "SparklesIcon"
  },
  {
    id: 4,
    title: "Excelencia",
    description: "Nos comprometemos a proporcionar la más alta calidad de representación legal, combinando experiencia técnica con un enfoque humano. Cada caso recibe nuestra atención completa y dedicada.",
    icon: "StarIcon"
  },
  {
    id: 5,
    title: "Justicia",
    description: "Luchamos incansablemente por los derechos de nuestros clientes, buscando no solo compensación legal sino también reconocimiento del daño sufrido y responsabilidad de los perpetradores.",
    icon: "ScaleIcon"
  },
  {
    id: 6,
    title: "Comunidad",
    description: "Creemos en el poder de la conexión comunitaria y trabajamos activamente para crear redes de apoyo que fortalezcan a las víctimas más allá del proceso legal.",
    icon: "UserGroupIcon"
  }];


  const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "La Dra. Rodríguez no solo es una abogada excepcional, sino una verdadera defensora de los derechos de las víctimas. Su enfoque compasivo y su dedicación incansable han transformado innumerables vidas. Es un honor trabajar junto a ella en casos complejos.",
    author: "Dr. Carlos Mendoza",
    role: "Director",
    organization: "Centro Nacional de Apoyo a Víctimas"
  },
  {
    id: 2,
    quote: "En mis 20 años como trabajadora social, nunca he conocido a una abogada que combine tan perfectamente la excelencia legal con la sensibilidad humana. María Elena trata cada caso como si fuera el más importante, y sus clientes sienten esa dedicación.",
    author: "Ana Martínez",
    role: "Trabajadora Social Clínica",
    organization: "Fundación de Salud Mental Comunitaria"
  },
  {
    id: 3,
    quote: "La colaboración con la Dra. Rodríguez ha sido transformadora para nuestra organización. Su experiencia en defensa de víctimas y su compromiso con la justicia social han ayudado a establecer nuevos estándares en la representación legal de víctimas de violencia de género.",
    author: "Isabel García",
    role: "Directora Ejecutiva",
    organization: "Red de Refugios para Mujeres"
  },
  {
    id: 4,
    quote: "Como colega y amiga, puedo atestiguar que María Elena vive y respira su misión de defender a las víctimas. Su integridad profesional y su pasión por la justicia son inspiradoras. Es una líder en nuestro campo y un modelo a seguir para abogados jóvenes.",
    author: "Lic. Roberto Fernández",
    role: "Presidente",
    organization: "Asociación de Abogados de Víctimas de España"
  }];


  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="animate-pulse">
          <div className="h-96 bg-muted" />
          <div className="max-w-7xl mx-auto px-6 py-20 space-y-8">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-5/6" />
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <HeroSection attorney={attorney} />
      <PersonalStory story={story} />
      <Credentials credentials={credentials} />
      <Timeline events={timelineEvents} />
      <CommunityInvolvement partnerships={partnerships} />
      <ValuesSection values={values} />
      <Testimonials testimonials={testimonials} />
      <ContactCTA />
    </div>);

}