import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Eye, X, CheckCircle2 } from 'lucide-react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "IT-infran modernisointi",
      category: "Infrastruktuuri",
      image: "https://picsum.photos/seed/server/800/600",
      description: "Orton Oy:n IT-infrastruktuurin päivitys ja modernisointi yhteistyössä kumppaneiden kanssa.",
      details: "Osallistuin Orton Oy:n IT-infrastruktuurin laajaan modernisointiprojektiin. Tehtäviini kuului mm. palvelinympäristön päivitys, verkkorakenteen optimointi ja uusien tietoturvakäytäntöjen jalkauttaminen yhteistyössä ulkoisten kumppaneiden kanssa. Projekti paransi järjestelmien luotettavuutta ja suorituskykyä merkittävästi.",
      tasks: [
        "Palvelinympäristön migraatio ja päivitys",
        "Verkkoinfrastruktuurin optimointi",
        "Tietoturvakäytäntöjen implementointi",
        "Yhteistyö ulkoisten IT-kumppaneiden kanssa"
      ],
      tags: ["IT Infra", "Modernisointi", "Orton"],
      link: "#",
      github: "#"
    },
    {
      title: "Azure Logic Apps Integraatiot",
      category: "Pilvipalvelut",
      image: "https://picsum.photos/seed/azure/800/600",
      description: "Kansainvälisten integraatiotyönkulkujen seuranta, luonti ja testaus Azure-ympäristössä.",
      details: "Kehitin ja ylläpidin kansainvälisiä integraatiotyönkulkuja Azure Logic Apps -alustalla. Työ sisälsi uusien integraatioiden suunnittelua, testausta ja monitorointia. Käytin myös Azure Function Appsia monimutkaisempien logiikoiden toteuttamiseen, mikä tehosti Pauligin sisäisiä prosesseja.",
      tasks: [
        "Logic Apps työnkulkujen suunnittelu ja toteutus",
        "Function Apps kehitys (C# / JavaScript)",
        "Integraatioiden monitorointi ja vianetsintä",
        "API-rajapintojen hallinta"
      ],
      tags: ["Azure", "Logic Apps", "Paulig"],
      link: "#",
      github: "#"
    },
    {
      title: "Turvatulostusjärjestelmät",
      category: "Palvelunhallinta",
      image: "https://picsum.photos/seed/print/800/600",
      description: "Turvatulostuspalveluiden asennus, hallinnointi ja monitorointi laajoissa asiakasympäristöissä.",
      details: "Vastasin turvatulostusratkaisujen asennuksesta ja ylläpidosta useissa asiakasympäristöissä. Työ sisälsi palvelinten konfigurointia, monitoimilaitteiden integrointia verkkoon ja käyttäjähallinnan optimointia Active Directoryn kautta.",
      tasks: [
        "Turvatulostuspalvelinten pystytys (PaperCut jne.)",
        "Monitoimilaitteiden konfigurointi ja verkottaminen",
        "Käyttäjähallinnan integraatio Active Directoryyn",
        "Asiakastuki ja loppukäyttäjäkoulutus"
      ],
      tags: ["L2 Support", "OIF", "Security"],
      link: "#",
      github: "#"
    },
    {
      title: "M365 & Intune Käyttöönotto",
      category: "Työasematuki",
      image: "https://picsum.photos/seed/m365/800/600",
      description: "M365-ympäristöjen hallinta, Autopilot-asennukset ja MDM-ratkaisujen ylläpito.",
      details: "Toteutin useita M365-siirtymiä ja Intune-laitehallinnan käyttöönottoja. Hyödynsin Windows Autopilotia laitteiden automaattiseen esiasennukseen, mikä vähensi manuaalisen työn määrää ja nopeutti uusien työntekijöiden aloitusta.",
      tasks: [
        "Intune-profiilien ja sovellusten hallinta",
        "Windows Autopilot -prosessien rakentaminen",
        "M365-lisenssien ja palveluiden hallinta",
        "Mobiililaitteiden hallinta (MDM)"
      ],
      tags: ["Intune", "M365", "Autopilot"],
      link: "#",
      github: "#"
    },
    {
      title: "Kyberturvallisuusdokumentaatio",
      category: "Tietoturva",
      image: "https://picsum.photos/seed/security/800/600",
      description: "Organisaation kyberturvallisuustilanteen dokumentointi ja loppukäyttäjäkoulutukset.",
      details: "Rakensin kattavan dokumentaation organisaation kyberturvallisuustilanteesta ja -ohjeistuksista. Järjestin myös loppukäyttäjäkoulutuksia tietoturvatietoisuuden lisäämiseksi, keskittyen erityisesti kalasteluviestien tunnistamiseen ja turvallisiin työtapoihin.",
      tasks: [
        "Tietoturvaohjeistusten laatiminen",
        "Kyberturvallisuuden nykytilan analysointi",
        "Loppukäyttäjien tietoturvakoulutukset",
        "Dokumentaation ylläpito ja päivitys"
      ],
      tags: ["Kyberturvallisuus", "Dokumentointi", "Koulutus"],
      link: "#",
      github: "#"
    },
    {
      title: "Kotilabra & Proxmox",
      category: "Harrastus",
      image: "https://picsum.photos/seed/homelab/800/600",
      description: "Oman kotilabran ylläpito, Proxmox-virtualisointi ja Raspberry Pi -projektit.",
      details: "Ylläpidän omaa kotilabraa, joka toimii testialustana uusille teknologioille. Käytän Proxmoxia virtualisointiin, ajaen useita Linux-palvelimia ja Docker-kontteja. Raspberry Pi -laitteita hyödynnetään mm. kotiautomaatiossa ja verkon monitoroinnissa.",
      tasks: [
        "Proxmox VE virtualisointialustan ylläpito",
        "Linux-palvelinten (Ubuntu/Debian) hallinta",
        "Docker-konttien orkestrointi",
        "Verkon monitorointi ja kotiautomaatio"
      ],
      tags: ["Proxmox", "Virtualisointi", "Linux"],
      link: "#",
      github: "#"
    }
  ];

  const [selectedProject, setSelectedProject] = React.useState<null | typeof projects[0]>(null);

  const [filter, setFilter] = React.useState('Kaikki');
  const categories = ['Kaikki', ...new Set(projects.map(p => p.category))];

  const filteredProjects = filter === 'Kaikki' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Projektigalleria</h2>
            <div className="h-1.5 w-20 bg-accent rounded-full"></div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? "bg-accent text-white shadow-lg shadow-accent/20" 
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedProject(project)}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors">
                    <Eye size={20} />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[60] cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-x-auto md:top-[10%] md:bottom-[10%] md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-3xl bg-white rounded-3xl shadow-2xl z-[70] overflow-hidden flex flex-col"
            >
              <div className="relative h-64 md:h-80 shrink-0">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-all shadow-lg"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="px-4 py-1.5 bg-accent text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                <h3 className="text-3xl font-display font-bold mb-6">{selectedProject.title}</h3>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-3">Projektin kuvaus</h4>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {selectedProject.details}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Keskeiset tehtävät</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.tasks.map((task, i) => (
                        <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                          <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-gray-700">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-3">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-gray-100 text-gray-500 text-xs font-bold rounded-full border border-gray-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
