import { motion } from 'motion/react';
import { 
  FileText, 
  Users, 
  Lock, 
  BadgeCheck, 
  Image as ImageIcon, 
  Info, 
  Send,
  Trophy,
  Calendar,
  Grid
} from 'lucide-react';

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-xl shadow-sm border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-10">
            <span className="text-2xl font-headline font-black italic tracking-tighter text-primary">
              Chocó Athletics
            </span>
            <div className="hidden md:flex gap-8 items-center">
              <a href="#" className="font-headline font-bold text-sm uppercase tracking-tight text-primary/60 hover:text-primary transition-colors">Leagues</a>
              <a href="#" className="font-headline font-bold text-sm uppercase tracking-tight text-primary border-b-4 border-primary pb-1">Clubs</a>
              <a href="#" className="font-headline font-bold text-sm uppercase tracking-tight text-primary/60 hover:text-primary transition-colors">Events</a>
              <a href="#" className="font-headline font-bold text-sm uppercase tracking-tight text-primary/60 hover:text-primary transition-colors">Results</a>
            </div>
          </div>
          <button className="bg-primary text-on-primary px-6 py-2 primary-button-slant font-headline font-bold uppercase text-xs tracking-widest scale-95 hover:scale-100 transition-transform active:scale-90">
            Register Club
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <header className="relative w-full h-[600px] overflow-hidden hero-slant bg-inverse-surface">
          <img 
            alt="Atleta de alto rendimiento" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 contrast-125 saturate-150"
            src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=2070&auto=format&fit=crop"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent to-transparent"></div>
          <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="bg-secondary-container text-on-secondary-container font-headline font-bold text-[10px] uppercase px-3 py-1 mb-6 tracking-widest inline-block rounded-sm">
                Afiliación 2024
              </span>
              <h1 className="font-headline font-black text-6xl md:text-8xl text-white uppercase leading-[0.9] tracking-tighter mb-6 -ml-1">
                Únete a la <br /> <span className="text-primary-container">Élite del Chocó</span>
              </h1>
              <p className="max-w-xl text-white/90 text-lg font-medium leading-relaxed">
                Formaliza tu club ante la Liga de Atletismo del Chocó y obtén el respaldo técnico para competir en el circuito nacional e internacional.
              </p>
            </motion.div>
          </div>
        </header>

        {/* Form Section */}
        <section className="max-w-7xl mx-auto px-6 -mt-32 pb-32 relative z-20">
          <form className="space-y-12">
            
            {/* Step 1: Identidad */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-surface-container-lowest p-8 md:p-12 shadow-2xl shadow-primary/5 rounded-xl border border-outline-variant/10"
            >
              <div className="flex items-start gap-6 mb-12 border-l-8 border-secondary-container pl-6">
                <div>
                  <span className="text-tertiary font-headline text-[10px] uppercase tracking-widest font-bold">Paso 01</span>
                  <h2 className="font-headline font-extrabold text-3xl text-on-surface uppercase tracking-tight">Identidad del Club</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Nombre Oficial del Club</label>
                  <input className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent py-4 px-5 font-sans outline-none transition-all" placeholder="Ej: Rayos del Atrato" type="text" />
                </div>
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Correo Electrónico</label>
                  <input className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent py-4 px-5 font-sans outline-none transition-all" placeholder="contacto@club.com" type="email" />
                </div>
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Teléfono de Contacto</label>
                  <input className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent py-4 px-5 font-sans outline-none transition-all" placeholder="+57 300 000 0000" type="tel" />
                </div>
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">País</label>
                  <input className="w-full bg-surface-container border-none rounded-lg py-4 px-5 font-sans font-bold text-primary" readOnly value="Colombia" />
                </div>
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Departamento</label>
                  <input className="w-full bg-surface-container border-none rounded-lg py-4 px-5 font-sans font-bold text-primary" readOnly value="Chocó" />
                </div>
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Ciudad / Municipio</label>
                  <select className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent py-4 px-5 font-sans outline-none appearance-none transition-all">
                    <option>Quibdó</option>
                    <option>Istmina</option>
                    <option>Condoto</option>
                    <option>Tadó</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Step 2: Legales */}
            <motion.div 
               variants={containerVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true }}
              className="bg-surface-container-lowest p-8 md:p-12 shadow-2xl shadow-primary/5 rounded-xl border border-outline-variant/10"
            >
              <div className="flex items-start gap-6 mb-12 border-l-8 border-primary pl-6">
                <div>
                  <span className="text-tertiary font-headline text-[10px] uppercase tracking-widest font-bold">Paso 02</span>
                  <h2 className="font-headline font-extrabold text-3xl text-on-surface uppercase tracking-tight">Fundamentos Legales</h2>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">NIT del Club</label>
                  <input className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary py-4 px-5 font-sans outline-none" placeholder="000.000.000-0" type="text" />
                </div>
                <div className="space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Representante Legal</label>
                  <input className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-lg focus:ring-2 focus:ring-primary py-4 px-5 font-sans outline-none" placeholder="Nombre completo" type="text" />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <label className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">URL Reconocimiento Deportivo (Si aplica)</label>
                  <div className="flex">
                    <span className="bg-surface-container flex items-center px-5 rounded-l-lg border-r border-outline-variant/20 text-primary font-bold text-sm">https://</span>
                    <input className="w-full bg-surface-container-low/30 border border-outline-variant/20 rounded-r-lg focus:ring-2 focus:ring-primary py-4 px-5 font-sans outline-none" placeholder="mindeporte.gov.co/resolucion-123" type="text" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 3: Assets & Credentials */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="lg:col-span-2 bg-surface-container-lowest p-8 md:p-12 shadow-2xl shadow-primary/5 rounded-xl border border-outline-variant/10"
              >
                <div className="flex items-start gap-6 mb-12 border-l-8 border-tertiary pl-6">
                  <div>
                    <span className="text-tertiary font-headline text-[10px] uppercase tracking-widest font-bold">Paso 03</span>
                    <h2 className="font-headline font-extrabold text-3xl text-on-surface uppercase tracking-tight">Anexos y Credenciales</h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FileUploadCard icon={<FileText />} label="Estatutos del Club (PDF)" weight="Máx 5MB" />
                  <FileUploadCard icon={<BadgeCheck />} label="ID Rep. Legal (PDF)" weight="Máx 2MB" />
                  <FileUploadCard icon={<Users />} label="Listado de Miembros (XLSX/PDF)" weight="Mín 10 atletas" />
                  <div className="border-2 border-dashed border-outline-variant/30 p-8 rounded-xl flex flex-col items-center justify-center text-center hover:bg-surface-container-low/50 transition-colors cursor-pointer group">
                    <Lock className="w-10 h-10 text-outline-variant/60 mb-3 group-hover:text-primary transition-colors" />
                    <span className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">Asignar Contraseña</span>
                    <input className="mt-4 w-full text-center border-none focus:ring-0 bg-transparent font-sans font-bold" placeholder="********" type="password" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-surface-container-highest p-10 flex flex-col items-center justify-center text-center rounded-xl relative overflow-hidden group border-b-8 border-secondary-container"
              >
                <div className="w-40 h-40 rounded-full bg-white mb-8 shadow-2xl flex items-center justify-center border-4 border-white overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                  <ImageIcon className="w-16 h-16 text-surface-container-highest" />
                </div>
                <h3 className="font-headline font-extrabold text-2xl text-on-surface uppercase mb-3">Escudo del Club</h3>
                <p className="text-on-surface/60 text-sm mb-10 leading-relaxed font-medium">Sube el logo oficial de tu club en alta resolución (PNG o SVG).</p>
                <button type="button" className="bg-inverse-surface text-white px-10 py-4 font-headline font-bold uppercase text-xs tracking-[0.2em] rounded-sm hover:bg-primary transition-colors w-full shadow-lg shadow-inverse-surface/20">
                  Seleccionar Imagen
                </button>
              </motion.div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-12 border-t border-outline-variant/10">
              <div className="flex items-center gap-6 max-w-xl">
                <div className="bg-secondary-container p-4 rounded-full shadow-lg shadow-secondary-container/20">
                  <Info className="w-6 h-6 text-on-secondary-container" />
                </div>
                <p className="text-sm text-on-surface/70 font-medium leading-relaxed">
                  Al radicar, confirmas que toda la información suministrada es verídica y que el club se somete a los reglamentos de la World Athletics y la Federación Colombiana de Atletismo.
                </p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-on-primary text-2xl font-headline font-black uppercase px-16 py-8 primary-button-slant shadow-2xl shadow-primary/40 flex items-center group overflow-hidden relative"
              >
                <span className="relative z-10 flex items-center gap-4">
                  Radicar Solicitud
                  <Send className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 slant-glow"></div>
              </motion.button>
            </div>

          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6">
              <span className="text-2xl font-headline font-black italic tracking-tighter text-primary">
                Chocó Athletics League
              </span>
              <p className="text-on-surface/60 max-w-sm font-medium leading-relaxed">
                Impulsando el talento atlético del Pacífico colombiano hacia el podio mundial.
              </p>
              <div className="pt-4 flex gap-4">
                <SocialLink icon={<Trophy />} />
                <SocialLink icon={<Calendar />} />
                <SocialLink icon={<Grid />} />
              </div>
              <p className="text-xs text-on-surface/40 font-bold uppercase tracking-widest pt-8">
                © 2024 Chocó Athletics League. Todos los derechos reservados.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-4">
                <FooterLink text="Privacy Policy" />
                <FooterLink text="Terms of Service" />
                <FooterLink text="Contact Support" />
              </div>
              <div className="space-y-4">
                <FooterLink text="Legal" />
                <FooterLink text="Safeguarding" />
                <FooterLink text="Partnerships" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FileUploadCard({ icon, label, weight }: { icon: React.ReactNode, label: string, weight: string }) {
  return (
    <div className="border-2 border-dashed border-outline-variant/30 p-8 rounded-xl flex flex-col items-center justify-center text-center hover:bg-surface-container-low/50 transition-colors cursor-pointer group">
      <div className="w-12 h-12 mb-4 text-outline-variant/60 group-hover:text-primary transition-colors">
        {icon}
      </div>
      <span className="font-headline font-bold text-[10px] uppercase tracking-wider text-on-surface/60">{label}</span>
      <span className="text-[9px] text-primary/40 mt-1 font-bold italic">{weight}</span>
    </div>
  );
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 border border-outline-variant/30 rounded-full flex items-center justify-center text-primary/60 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1">
      {icon}
    </a>
  );
}

function FooterLink({ text }: { text: string }) {
  return (
    <a href="#" className="block text-sm font-bold text-on-surface/60 hover:text-primary transition-colors underline-offset-4 hover:underline decoration-2">
      {text}
    </a>
  );
}
