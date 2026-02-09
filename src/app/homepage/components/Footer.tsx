import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

interface FooterLink {
  id: number;
  label: string;
  href: string;
}

interface FooterSection {
  id: number;
  title: string;
  links: FooterLink[];
}

const footerSections: FooterSection[] = [
  {
    id: 1,
    title: "Servicios Legales",
    links: [
      { id: 1, label: "Violencia Doméstica", href: "/legal-services" },
      { id: 2, label: "Agresión Sexual", href: "/legal-services" },
      { id: 3, label: "Acoso Laboral", href: "/legal-services" },
      { id: 4, label: "Derechos de Víctimas", href: "/legal-services" }
    ]
  },
  {
    id: 2,
    title: "Recursos",
    links: [
      { id: 1, label: "Centro de Recursos", href: "#" },
      { id: 2, label: "Líneas de Crisis", href: "#" },
      { id: 3, label: "Guías Legales", href: "#" },
      { id: 4, label: "Grupos de Apoyo", href: "#" }
    ]
  },
  {
    id: 3,
    title: "Sobre Nosotros",
    links: [
      { id: 1, label: "Sobre la Abogada", href: "/about" },
      { id: 2, label: "Credenciales", href: "/about" },
      { id: 3, label: "Testimonios", href: "#" },
      { id: 4, label: "Blog Legal", href: "#" }
    ]
  },
  {
    id: 4,
    title: "Contacto",
    links: [
      { id: 1, label: "Agendar Consulta", href: "/contact" },
      { id: 2, label: "Portal de Cliente", href: "#" },
      { id: 3, label: "Preguntas Frecuentes", href: "#" },
      { id: 4, label: "Ubicación", href: "/contact" }
    ]
  }
];

const socialLinks = [
  { id: 1, icon: "facebook", href: "#", label: "Facebook" },
  { id: 2, icon: "twitter", href: "#", label: "Twitter" },
  { id: 3, icon: "linkedin", href: "#", label: "LinkedIn" },
  { id: 4, icon: "instagram", href: "#", label: "Instagram" }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link href="/homepage" className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary">
                <Icon name="ShieldCheckIcon" size={28} className="text-primary-foreground" variant="solid" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold font-headline">VictimAdvocate</span>
                <span className="text-xs opacity-80">Justicia con Compasión</span>
              </div>
            </Link>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Representación legal especializada para víctimas. Tu voz importa, tu justicia es nuestra misión.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary transition-gentle"
                >
                  <Icon name="ShareIcon" size={20} />
                </a>
              ))}
            </div>
          </div>
          
          {footerSections.map((section) => (
            <div key={section.id}>
              <h3 className="text-lg font-semibold font-headline mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="text-sm opacity-80 hover:opacity-100 hover:text-brand-accent transition-gentle"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm opacity-80">
              <p>&copy; {currentYear} VictimAdvocate. Todos los derechos reservados.</p>
              <div className="flex items-center space-x-4">
                <Link href="#" className="hover:opacity-100 transition-gentle">
                  Política de Privacidad
                </Link>
                <span>|</span>
                <Link href="#" className="hover:opacity-100 transition-gentle">
                  Términos de Servicio
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-sm opacity-80">
              <Icon name="MapPinIcon" size={16} />
              <span>Madrid, España</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}