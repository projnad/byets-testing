import { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  Menu, 
  Store, 
  Settings2, 
  Network, 
  Home, 
  Sprout, 
  BarChart3, 
  LayoutGrid,
  ChevronRight,
  Quote
} from "lucide-react";

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ3iRR0TqZARPjIs-iONlD3ntYe9kSz1_ldecUE7efBV5ySgYN12LZNl_ngHFoTQKDPOcjrMSbRF_WPlT4HH2KUzAr4BMRSE_hVTI_x7bwGfq1iNizpQ9t-huQDcL0Wh6x44ErWkzGjoHLgfim4krfq2PZbEjgLAFIv-Grhyqt5eavsc-6CfNg60tMqkran8aea8qZVEV971oTOYiEDJ4ixk3yWE-3e-tslbWyBiN8z8Yp78oHEYMQ5DolLb7hKQxYlTzSQUT3iIk",
  profile: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVO7MyVuf7HMIofGMebVLyVtLXMyvaCtZ4C_ILJ6CTkIhE8bdv9xcOcJcKa6LM2uXdeIe20JV2Qx5GUcWDZRBXcqVR7xs8VyTgWhm_6JfVfzOmrPaexykDjXRUoMNTfuWXHTuxJOnRzZozQ7Dyz1tF7cxGTCMa2c-FJt4zujop_Z9SIjA0tJ58br0y86U9mGMMCis_KsqVxUOtjgqnWw0ue7FeuMJHb1sCUKBtBt7CZW83jv7hg9kArGDKklfHsdJsbAWeQkRbwpY",
  ict: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbuATVJOKC0B6Lq_K0yPSCDhFV8fWxtq5mWoPm7WhEwid8NgPvS8cZ83xCm2xDCg4OrR_9_eZZfIImYs-NHIUFwrNYrFiyqYI8xHFJ8PqgwIV9fIBLu0dCytdXwkQevMo-WewnUQvX5d61H2SHn7eZ0a42P00ah4GLQ9qzw_m-xyzVHWNGOSfyZ-cBwCBeEZ4wBcHF9codxeyuoKHm8o4TTAstiXcv3sNhKjboNnFE9xpL67aAottExcOCGBiprhoI47HoSjhkhjs",
  garment: "https://lh3.googleusercontent.com/aida-public/AB6AXuBn_4Ok5bRBLpdMPEVLg50aOaWgJ5FYnSk8XecLtg22ew8k7Pm6Fhvxhv09ID5mHOfVJtBPCs_-OXY8TMRouI9JTKwtDs9fnnK9UmDnZuq3mc6oIPr3uLR50QdhRwY5j8sjJlD9ANRriPfbrQPh5GyisKMiYjdUiDHZpyPOlgAQMCFWIMvDDW3DZ08yVjMYdRIsFP3HbZFIAxPUl_WH8KPvltqeZGRg7p-hubzxrHAXhUC-wf3fi-lhIqwHupiiicsGkU1S7bIjSu8",
  successStory: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtCQyzn1JRcxim9r19iFM8VYgPU8_-kqVQfHWBJ4xO8X6QNbVK0ooouFVIhdcrFnj7KchKf0LxnBRmnvtlrS6Pb6iQfv9eK2U319eJc37VlvGCURWkC-jB4Dd8902mwcDTBDm0Tr_4wCmObhqhPmU5Mc9ikY-q0cEW5gO684GqdhlKKS9Khkc3gPKEqH2tUzPG4DGGSoSZXWHhUJAf_PWHSsuROlEb9RWa8NI61ggmo2vfPm2tnz-HFU-VAOtl7LEjWvYsWwx5ENc"
};

export default function App() {
  return (
    <div className="min-h-screen pb-24 md:pb-0 flex flex-col items-center">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface border-b border-surface-container-high h-16 flex items-center justify-between px-5 md:px-16">
        <button className="p-2 -ml-2 text-swiss-blue">
          <Menu size={24} />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-swiss-blue">BYETS</h1>
        <div className="w-9 h-9 rounded-full overflow-hidden border border-surface-container-highest">
          <img src={IMAGES.profile} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="w-full max-w-7xl pt-16">
        {/* Hero Section */}
        <section className="relative h-[600px] md:h-[700px] overflow-hidden">
          <img 
            src={IMAGES.hero} 
            alt="Training Workshop" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-16 pb-12 md:pb-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl space-y-6"
            >
              <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Building Youth Employability Through Skills (BYETS)
              </h2>
              <p className="text-lg md:text-xl text-blue-100/90 font-medium">
                Empowering youth in Bangladesh through market-driven skills training.
              </p>
              <button className="bg-byets-orange text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all w-fit">
                Apply Now
              </button>
            </motion.div>
          </div>
        </section>

        {/* Special Focus Section */}
        <section className="py-12 md:py-20 px-6 md:px-16 bg-surface-container-low">
          <div className="max-w-4xl">
            <span className="text-byets-orange text-sm font-bold tracking-[0.2em] uppercase block mb-4">
              Special Focus
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-swiss-blue mb-6">
              Spotlight: Agro-processing Sector
            </h3>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-12">
              BYETS prioritizes the Agro-processing sector to bridge the gap between agricultural potential and industrial productivity, creating sustainable career pathways for Bangladeshi youth.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <AgroCard 
                icon={<Store size={24} />} 
                title="Market Access" 
                desc="Connecting local processors with regional and global supply chains." 
              />
              <AgroCard 
                icon={<Settings2 size={24} />} 
                title="Technical Training" 
                desc="Modernizing skillsets for automated food processing and safety." 
              />
              <AgroCard 
                icon={<Network size={24} />} 
                title="Value Chain" 
                desc="Enhancing efficiency from farm gate to final consumer product." 
              />
            </div>
          </div>
        </section>

        {/* Impact Stats Section */}
        <section className="py-16 px-6 md:px-16 bg-swiss-blue text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard value="25k+" label="Youth Trained" />
            <StatCard value="100+" label="Industry Partners" />
            <StatCard value="85%" label="Placement Rate" />
            <StatCard value="12" label="Districts Reached" />
          </div>
        </section>

        {/* Other Sectors Section */}
        <section className="py-16 md:py-24 px-6 md:px-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-swiss-blue">Other Priority Sectors</h3>
            <button className="text-byets-orange font-bold flex items-center gap-1 group">
              View All <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-6 -mx-6 px-6 no-scrollbar snap-x">
            <SectorCard 
              image={IMAGES.ict} 
              title="ICT & Digital Economy" 
              desc="Cloud computing, web development, and digital literacy." 
            />
            <SectorCard 
              image={IMAGES.garment} 
              title="Readymade Garments" 
              desc="Quality control, fashion design, and production management." 
            />
          </div>
        </section>

        {/* Success Story Section */}
        <section className="py-16 md:py-24 px-6 md:px-16 bg-surface-container-low">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <img 
                src={IMAGES.successStory} 
                alt="Success Story" 
                className="rounded-2xl shadow-xl w-full aspect-[4/5] object-cover" 
              />
              <div className="absolute -bottom-6 -right-6 bg-byets-orange p-6 rounded-2xl hidden md:block">
                <Quote size={40} className="text-white opacity-40 mb-2" />
                <p className="text-white font-bold text-xl">Success Story</p>
              </div>
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-byets-orange uppercase tracking-wider mb-2">Success Story</h3>
                <h4 className="text-3xl font-bold text-on-surface">From Local Farmer to Food Quality Specialist</h4>
              </div>
              <div className="relative pl-8 border-l-4 border-byets-orange">
                <p className="text-xl italic text-on-surface-variant leading-relaxed">
                  "Through BYETS, I gained the technical skills and market knowledge to transform my family’s small-scale processing into a sustainable business. I am now proud to contribute to my community's food security."
                </p>
                <footer className="mt-4 font-bold text-on-surface">
                  — Fatema Khatun, Agro-processing Trainee
                </footer>
              </div>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Fatema joined the BYETS vocational training program in Bogura. After completing the technical module on food safety and value chain management, she secured a position as a Quality Control Assistant at a leading regional processing plant, doubling her household income.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-6 md:px-16">
          <div className="bg-secondary-container rounded-[2rem] p-8 md:p-20 text-center space-y-8">
            <h3 className="text-3xl md:text-5xl font-bold text-on-secondary-container">
              Ready to build your future?
            </h3>
            <p className="text-lg md:text-xl text-on-secondary-container/80 max-w-2xl mx-auto">
              Join thousands of youth transforming their careers through BYETS professional training programs.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
              <button className="w-full md:w-auto bg-swiss-blue text-white px-10 py-4 rounded-xl font-bold shadow-lg hover:brightness-110 transition-all">
                Partner with Us
              </button>
              <button className="w-full md:w-auto border-2 border-swiss-blue text-swiss-blue px-10 py-4 rounded-xl font-bold hover:bg-swiss-blue/5 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-6 border-t border-surface-container-high flex flex-col items-center space-y-12 bg-surface-container-lowest">
          <h2 className="text-3xl font-bold text-swiss-blue">BYETS</h2>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <a href="#" className="text-on-surface-variant hover:text-byets-orange transition-colors">Privacy Policy</a>
            <a href="#" className="text-on-surface-variant hover:text-byets-orange transition-colors">Terms of Use</a>
            <a href="#" className="text-on-surface-variant hover:text-byets-orange transition-colors">Contact</a>
          </div>
          <div className="text-center space-y-2">
            <p className="text-on-surface-variant opacity-70">
              © 2024 Swisscontact BYETS Project. All rights reserved.
            </p>
            <div className="flex items-center justify-center gap-2 grayscale brightness-125 opacity-50 h-8">
              {/* Institutional logos would go here */}
            </div>
          </div>
        </footer>
      </main>

      {/* Navigation Mobile */}
      <nav className="fixed bottom-0 w-full z-50 bg-white/90 backdrop-blur-md border-t border-surface-container-high px-6 py-3 md:hidden flex justify-between items-center shadow-2xl">
        <NavButton icon={<Home size={22} />} label="Overview" active />
        <NavButton icon={<Sprout size={22} />} label="Agro" />
        <NavButton icon={<BarChart3 size={22} />} label="Impact" />
        <NavButton icon={<LayoutGrid size={22} />} label="Menu" />
      </nav>
    </div>
  );
}

function AgroCard({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container-high shadow-sm flex flex-col items-start gap-4"
    >
      <div className="p-3 rounded-xl bg-surface-container-low text-swiss-blue">
        {icon}
      </div>
      <div>
        <h4 className="text-xl font-bold text-swiss-blue mb-2">{title}</h4>
        <p className="text-on-surface-variant leading-relaxed text-sm">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

function StatCard({ value, label }: { value: string, label: string }) {
  return (
    <div className="p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center space-y-2 flex flex-col justify-center">
      <span className="text-3xl md:text-5xl font-bold text-byets-orange block">
        {value}
      </span>
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/70">
        {label}
      </span>
    </div>
  );
}

function SectorCard({ image, title, desc }: { image: string, title: string, desc: string }) {
  return (
    <div className="min-w-[280px] md:min-w-[400px] snap-start bg-surface rounded-2xl border border-surface-container-high overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="h-40 md:h-56 bg-surface-container-high">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-6 space-y-3">
        <h4 className="text-lg font-bold text-swiss-blue">{title}</h4>
        <p className="text-on-surface-variant text-sm leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}

function NavButton({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`flex flex-col items-center gap-1 transition-all ${active ? "text-byets-orange" : "text-on-surface-variant opacity-60"}`}>
      <div className={`p-1 rounded-xl transition-colors ${active ? "bg-byets-orange/10" : ""}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold">{label}</span>
    </button>
  );
}
