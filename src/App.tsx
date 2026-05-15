import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
  Quote,
  X,
  ArrowRight
} from "lucide-react";

const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ3iRR0TqZARPjIs-iONlD3ntYe9kSz1_ldecUE7efBV5ySgYN12LZNl_ngHFoTQKDPOcjrMSbRF_WPlT4HH2KUzAr4BMRSE_hVTI_x7bwGfq1iNizpQ9t-huQDcL0Wh6x44ErWkzGjoHLgfim4krfq2PZbEjgLAFIv-Grhyqt5eavsc-6CfNg60tMqkran8aea8qZVEV971oTOYiEDJ4ixk3yWE-3e-tslbWyBiN8z8Yp78oHEYMQ5DolLb7hKQxYlTzSQUT3iIk",
  profile: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVO7MyVuf7HMIofGMebVLyVtLXMyvaCtZ4C_ILJ6CTkIhE8bdv9xcOcJcKa6LM2uXdeIe20JV2Qx5GUcWDZRBXcqVR7xs8VyTgWhm_6JfVfzOmrPaexykDjXRUoMNTfuWXHTuxJOnRzZozQ7Dyz1tF7cxGTCMa2c-FJt4zujop_Z9SIjA0tJ58br0y86U9mGMMCis_KsqVxUOtjgqnWw0ue7FeuMJHb1sCUKBtBt7CZW83jv7hg9kArGDKklfHsdJsbAWeQkRbwpY",
  ict: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbuATVJOKC0B6Lq_K0yPSCDhFV8fWxtq5mWoPm7WhEwid8NgPvS8cZ83xCm2xDCg4OrR_9_eZZfIImYs-NHIUFwrNYrFiyqYI8xHFJ8PqgwIV9fIBLu0dCytdXwkQevMo-WewnUQvX5d61H2SHn7eZ0a42P00ah4GLQ9qzw_m-xyzVHWNGOSfyZ-cBwCBeEZ4wBcHF9codxeyuoKHm8o4TTAstiXcv3sNhKjboNnFE9xpL67aAottExcOCGBiprhoI47HoSjhkhjs",
  garment: "https://lh3.googleusercontent.com/aida-public/AB6AXuBn_4Ok5bRBLpdMPEVLg50aOaWgJ5FYnSk8XecLtg22ew8k7Pm6Fhvxhv09ID5mHOfVJtBPCs_-OXY8TMRouI9JTKwtDs9fnnK9UmDnZuq3mc6oIPr3uLR50QdhRwY5j8sjJlD9ANRriPfbrQPh5GyisKMiYjdUiDHZpyPOlgAQMCFWIMvDDW3DZ08yVjMYdRIsFP3HbZFIAxPUl_WH8KPvltqeZGRg7p-hubzxrHAXhUC-wf3fi-lhIqwHupiiicsGkU1S7bIjSu8",
  successStory: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtCQyzn1JRcxim9r19iFM8VYgPU8_-kqVQfHWBJ4xO8X6QNbVK0ooouFVIhdcrFnj7KchKf0LxnBRmnvtlrS6Pb6iQfv9eK2U319eJc37VlvGCURWkC-jB4Dd8902mwcDTBDm0Tr_4wCmObhqhPmU5Mc9ikY-q0cEW5gO684GqdhlKKS9Khkc3gPKEqH2tUzPG4DGGSoSZXWHhUJAf_PWHSsuROlEb9RWa8NI61ggmo2vfPm2tnz-HFU-VAOtl7LEjWvYsWwx5ENc"
};

const SECTORS = [
  {
    id: "agro",
    title: "Agro-processing",
    image: IMAGES.successStory,
    desc: "Modernizing food processing and safety standards.",
    longDesc: "BYETS prioritizes the Agro-processing sector to bridge the gap between agricultural potential and industrial productivity. We work with private sectors to develop market-driven curricula, focusing on food safety, quality control, and value chain management to create sustainable career pathways.",
    outcomes: ["Food Safety Certifications", "Value Chain Optimization", "Modern Equipment Training"]
  },
  {
    id: "ict",
    title: "ICT & Digital Economy",
    image: IMAGES.ict,
    desc: "Cloud computing, web development, and digital literacy.",
    longDesc: "The ICT sector training is designed to meet the growing demand for digital skills in Bangladesh and globally. Our programs cover everything from basic digital literacy for rural youth to advanced tracks in cloud computing and software development, ensuring youth are ready for the gig economy and beyond.",
    outcomes: ["Web Development Basics", "Cloud Architecture Prep", "Gig Economy Readiness"]
  },
  {
    id: "garment",
    title: "Readymade Garments",
    image: IMAGES.garment,
    desc: "Quality control, fashion design, and production management.",
    longDesc: "As the backbone of Bangladesh's economy, the RMG sector requires a highly skilled workforce to move into high-value production. BYETS provides advanced training in lean manufacturing, digital pattern making, and sustainable production practices, helping youth secure supervisory and technical roles.",
    outcomes: ["Lean Manufacturing", "Digital Pattern Making", "Compliance Standards"]
  }
];

export default function App() {
  const [showAllSectors, setShowAllSectors] = useState(false);
  const [selectedSector, setSelectedSector] = useState<(typeof SECTORS)[0] | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 64; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setActiveTab(id);
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 flex flex-col items-center">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md border-b border-surface-container-high h-16 flex items-center justify-between px-5 md:px-16">
        <button className="p-2 -ml-2 text-swiss-blue hover:bg-surface-container-low rounded-lg transition-colors">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight text-swiss-blue">BYETS</h1>
          <div className="hidden md:block h-6 w-px bg-surface-container-high" />
          <p className="hidden md:block text-xs font-medium text-on-surface-variant/60 max-w-[200px] leading-tight">
            Building Youth Employability Through Skills
          </p>
        </div>
        <div className="w-9 h-9 rounded-full overflow-hidden border border-surface-container-highest">
          <img src={IMAGES.profile} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </header>

      <main className="w-full max-w-7xl pt-16">
        {/* Hero Section */}
        <section id="overview" className="relative h-[600px] md:h-[700px] overflow-hidden">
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
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-byets-orange animate-pulse" />
                Embassy of the Netherlands Funded Project
              </div>
              <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Building Youth Employability Through Skills (BYETS)
              </h2>
              <p className="text-lg md:text-xl text-blue-100/90 font-medium">
                Empowering 25,000 youth in Bangladesh through market-driven technical and workplace skills training.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => scrollToSection("sectors")}
                  className="bg-byets-orange text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all w-fit"
                >
                  Explore Programs
                </button>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-4 rounded-xl flex items-center gap-3">
                  <div className="text-white">
                    <p className="text-xs font-bold text-white/60 uppercase">Implementation</p>
                    <p className="font-bold">Swisscontact</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Special Focus Section */}
        <section id="agro" className="py-12 md:py-24 px-6 md:px-16 bg-surface-container-low">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <span className="text-byets-orange text-sm font-bold tracking-[0.2em] uppercase block mb-4">
                  Project Focus
                </span>
                <h3 className="text-3xl md:text-5xl font-bold text-swiss-blue mb-6 leading-tight">
                  Driving Sustainable Growth Across Priority Sectors
                </h3>
                <p className="text-lg text-on-surface-variant leading-relaxed">
                  The BYETS project (2022-2026) aims to assist 25,000 youth (including 40% women) in finding decent employment or self-employment. We work in the <strong>Agro-processing</strong>, <strong>Readymade Garments (RMG)</strong>, and <strong>Information and Communication Technology (ICT)</strong> sectors.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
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

            <div className="relative">
              <div className="sticky top-24 space-y-8">
                <div className="bg-white p-8 rounded-3xl border border-surface-container-high shadow-xl space-y-6">
                  <h4 className="text-2xl font-bold text-swiss-blue">Where We Work</h4>
                  <p className="text-on-surface-variant">BYETS operates in key industrial hubs and rural processing centers across Bangladesh, ensuring inclusive growth.</p>
                  <div className="grid grid-cols-2 gap-4">
                    {["Dhaka", "Chattogram", "Bogura", "Khulna", "Sylhet", "Rajshahi"].map((city) => (
                      <div key={city} className="flex items-center gap-2 text-sm font-bold text-swiss-blue bg-surface-container-low px-4 py-3 rounded-xl border border-surface-container-high">
                        <div className="w-1.5 h-1.5 rounded-full bg-byets-orange" />
                        {city}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-byets-orange/10 p-8 rounded-3xl border border-byets-orange/20">
                  <p className="text-byets-orange font-bold text-sm uppercase tracking-widest mb-4">The Dutch Commitment</p>
                  <p className="text-on-surface-variant leading-relaxed">
                    BYETS is a project that is funded by the <strong>Embassy of the Netherlands in Bangladesh</strong>, reflecting a shared commitment to youth empowerment and sustainable economic development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Stats Section */}
        <section id="impact" className="py-16 px-6 md:px-16 bg-swiss-blue text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.4),transparent)]" />
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard value="25,000" label="Target Youth" />
            <StatCard value="40%" label="Women Target" />
            <StatCard value="200+" label="Partnerships" />
            <StatCard value="2026" label="Project End" />
          </div>
        </section>

        {/* Other Sectors Section */}
        <section id="sectors" className="py-16 md:py-24 px-6 md:px-16">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-3xl font-bold text-swiss-blue">Our Priority Sectors</h3>
              <p className="text-on-surface-variant mt-2">Tailored skills for the future of Bangladesh.</p>
            </div>
            <button 
              onClick={() => setShowAllSectors(!showAllSectors)}
              className="hidden md:flex text-byets-orange font-bold items-center gap-1 group bg-byets-orange/5 px-6 py-3 rounded-full hover:bg-byets-orange/10 transition-colors"
            >
              {showAllSectors ? "Show Feature" : "View All"} 
              <ChevronRight size={18} className={`transition-transform ${showAllSectors ? "rotate-90" : "group-hover:translate-x-1"}`} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SECTORS.map((sector) => (
              <SectorCard 
                key={sector.id}
                image={sector.image} 
                title={sector.title} 
                desc={sector.desc} 
                onClick={() => setSelectedSector(sector)}
              />
            ))}
          </div>
        </section>

        {/* Success Story Section */}
        <section className="py-16 md:py-24 px-6 md:px-16 bg-surface-container-low overflow-hidden relative">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src={IMAGES.successStory} 
                alt="Fatema Khatun" 
                className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover" 
              />
              <div className="absolute -bottom-8 -right-8 bg-byets-orange p-8 rounded-3xl shadow-xl hidden md:block">
                <Quote size={40} className="text-white opacity-30 mb-4" />
                <p className="text-white font-bold text-2xl leading-tight">Empowered<br/>by BYETS</p>
              </div>
            </motion.div>
            <div className="space-y-8">
              <div>
                <div className="inline-block bg-byets-orange/10 text-byets-orange px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                  Success Story
                </div>
                <h4 className="text-4xl font-bold text-on-surface leading-tight">
                  From Small-scale Farmer to Quality Assurance Expert
                </h4>
              </div>
              <p className="text-xl italic text-on-surface-variant leading-relaxed pl-6 border-l-4 border-byets-orange">
                "Through BYETS, I gained the technical skills and market knowledge to transform my family’s small-scale processing into a sustainable business. I am now proud to contribute to my community's food security."
              </p>
              <div className="space-y-6">
                <p className="text-lg text-on-surface-variant leading-relaxed">
                  <strong>Fatema Khatun</strong> joined the BYETS training program in Bogura. After completing her technical module, she secured a position as a Quality Control Assistant at a leading regional processing plant, significantly increasing her household income.
                </p>
                <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-surface-container-high">
                  <div className="w-12 h-12 rounded-full bg-swiss-blue flex items-center justify-center text-white">
                    <BarChart3 size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-swiss-blue">Household Income Impact</p>
                    <p className="text-xs text-on-surface-variant">Income doubled post-training</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-6 md:px-16">
          <div className="bg-primary rounded-[3rem] p-8 md:p-24 text-center space-y-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-byets-orange/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />
            
            <div className="relative z-10 space-y-6">
              <h3 className="text-4xl md:text-6xl font-bold text-white max-w-3xl mx-auto leading-tight">
                Partner with us to shape the future workforce
              </h3>
              <p className="text-lg md:text-2xl text-blue-100/70 max-w-2xl mx-auto">
                We collaborate with private sector companies to design and deliver market-led skills training.
              </p>
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => alert("Partner inquiry sent!")}
                className="w-full md:w-auto bg-byets-orange text-white px-12 py-5 rounded-2xl font-bold shadow-xl hover:scale-105 transition-all text-lg"
              >
                Become an Industry Partner
              </button>
              <button 
                onClick={() => scrollToSection("sectors")}
                className="w-full md:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all text-lg"
              >
                Apply for Training
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 px-6 border-t border-surface-container-high flex flex-col items-center bg-surface-container-lowest">
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left mb-16">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-swiss-blue">BYETS</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Building Youth Employability Through Skills (BYETS) is implemented by Swisscontact and funded by the Embassy of the Netherlands in Bangladesh.
              </p>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-swiss-blue uppercase tracking-widest text-xs">Quick Links</h4>
              <ul className="space-y-4">
                <li><button onClick={() => scrollToSection("overview")} className="text-on-surface-variant hover:text-byets-orange transition-colors">Overview</button></li>
                <li><button onClick={() => scrollToSection("agro")} className="text-on-surface-variant hover:text-byets-orange transition-colors">Agro-processing</button></li>
                <li><button onClick={() => scrollToSection("impact")} className="text-on-surface-variant hover:text-byets-orange transition-colors">Our Impact</button></li>
                <li><button onClick={() => scrollToSection("sectors")} className="text-on-surface-variant hover:text-byets-orange transition-colors">Sectors</button></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-swiss-blue uppercase tracking-widest text-xs">Contact Us</h4>
              <div className="space-y-4 text-sm text-on-surface-variant leading-relaxed">
                <p>House 20, Road 68, Gulshan 2<br/>Dhaka 1212, Bangladesh</p>
                <p>Email: info.byets@swisscontact.org</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-12 w-full pt-12 border-t border-surface-container-high">
            <div className="text-center space-y-4">
              <h4 className="text-[10px] font-bold text-swiss-blue uppercase tracking-[0.3em]">Our Network</h4>
              <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 grayscale opacity-50 contrast-125">
                <span className="text-sm font-black tracking-tighter">UCEP BANGLADESH</span>
                <span className="text-sm font-black tracking-tighter">MAWTS</span>
                <span className="text-sm font-black tracking-tighter">TMSS</span>
                <span className="text-sm font-black tracking-tighter">SKS FOUNDATION</span>
                <span className="text-sm font-black tracking-tighter">PKSF</span>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant opacity-60">
              © 2024 Swisscontact BYETS Project. All rights reserved.
            </p>
          </div>
        </footer>
      </main>

      {/* Navigation Mobile */}
      <nav className="fixed bottom-0 w-full z-50 bg-white/95 backdrop-blur-md border-t border-surface-container-high px-6 py-3 md:hidden flex justify-between items-center shadow-2xl">
        <NavButton icon={<Home size={22} />} label="Overview" active={activeTab === "overview"} onClick={() => scrollToSection("overview")} />
        <NavButton icon={<Sprout size={22} />} label="Agro" active={activeTab === "agro"} onClick={() => scrollToSection("agro")} />
        <NavButton icon={<BarChart3 size={22} />} label="Impact" active={activeTab === "impact"} onClick={() => scrollToSection("impact")} />
        <NavButton icon={<LayoutGrid size={22} />} label="Sectors" active={activeTab === "sectors"} onClick={() => scrollToSection("sectors")} />
      </nav>

      {/* Sector Details Modal */}
      <AnimatePresence>
        {selectedSector && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSector(null)}
              className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedSector(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full text-primary hover:bg-white transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="h-64 relative">
                <img src={selectedSector.image} alt={selectedSector.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-swiss-blue">{selectedSector.title}</h3>
                  <p className="text-lg text-on-surface-variant font-medium mt-2">{selectedSector.desc}</p>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-bold text-on-surface flex items-center gap-2">
                    <ArrowRight size={18} className="text-byets-orange" /> Program Overview
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    {selectedSector.longDesc}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedSector.outcomes?.map((outcome, idx) => (
                    <div key={idx} className="bg-surface-container-low p-3 rounded-xl border border-surface-container-high">
                      <p className="text-xs font-bold text-swiss-blue leading-tight">{outcome}</p>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => {
                    alert(`Starting application for ${selectedSector.title}`);
                    setSelectedSector(null);
                  }}
                  className="w-full bg-swiss-blue text-white py-4 rounded-xl font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  Start Training Application
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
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

function SectorCard({ image, title, desc, onClick }: { image: string, title: string, desc: string, onClick: () => void, key?: string | number }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={() => { onClick(); }}
      className="min-w-[280px] md:min-w-full snap-start cursor-pointer bg-surface rounded-2xl border border-surface-container-high overflow-hidden shadow-sm hover:shadow-md transition-all group"
    >
      <div className="h-40 md:h-56 bg-surface-container-high overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <div className="p-6 space-y-3">
        <h4 className="text-lg font-bold text-swiss-blue group-hover:text-byets-orange transition-colors">{title}</h4>
        <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-2">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

function NavButton({ icon, label, active = false, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all flex-1 ${active ? "text-byets-orange" : "text-on-surface-variant opacity-60"}`}
    >
      <div className={`p-1 rounded-xl transition-colors ${active ? "bg-byets-orange/10" : ""}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold">{label}</span>
    </button>
  );
}
