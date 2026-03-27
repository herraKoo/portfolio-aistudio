import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Heart } from 'lucide-react';

const CV: React.FC = () => {
  const experiences = [
    {
      title: "Tietohallinnon assistentti",
      company: "Orton Oy",
      logo: "https://www.orton.fi/wp-content/themes/orton/dist/images/orton-logo-2026.svg",
      period: "01/2024 - Nykyhetki",
      location: "Helsinki",
      description: "Potilastietojärjestelmän ylläpito, M365-koulutukset, tietoturvatiimin jäsenyys, kyberturvallisuusdokumentaation rakentaminen ja IT-infran modernisointiprojektit.",
      skills: ["M365", "Tietoturva", "Kyberturvallisuus", "IT Infra"]
    },
    {
      title: "Trainee – integration engineer",
      company: "Paulig Oy",
      logo: "https://www.pauliggroup.com/sites/default/themes/pauliggroup/logo.svg",
      period: "04/2023 - 10/2023",
      location: "Helsinki",
      description: "Azure Logic Apps ja Function Apps -työnkulkujen seuranta, luonti ja testaus kansainvälisessä integraatiotiimissä.",
      skills: ["Azure Logic Apps", "Function Apps", "Integraatiot", "Cloud"]
    },
    {
      title: "Järjestelmäasiantuntija – turvatulostuspalvelut",
      company: "Office Innovations Finland Oy",
      logo: "https://www.oif.fi/wp-content/uploads/OIF_Part-of-Nestit-Group_Red_web.png",
      period: "08/2021 - 07/2023",
      location: "Espoo",
      description: "L2-tason tuki, turvatulostuspalveluiden asennus ja hallinnointi, monitoimilaitteiden monitorointi sekä M365 ja Active Directory ylläpito.",
      skills: ["L2 Support", "Active Directory", "M365", "Print Services"]
    },
    {
      title: "Järjestelmäasiantuntija – työasematuki",
      company: "Hilla IT (aiemmin Faktory Oy)",
      logo: "https://hillait.fi/wp-content/uploads/2021/08/hilla-it-logo-vaaka-rgb.png",
      period: "11/2017 - 07/2021",
      location: "Espoo",
      description: "Service Desk -työskentely, M365-ympäristöjen hallinta, Azure AD, Intune, Autopilot, MDM ja työasemien valvonta.",
      skills: ["Intune", "Azure AD", "Autopilot", "MDM", "Service Desk"]
    },
    {
      title: "Yrittäjä",
      company: "Näveri Kimmo Tapani 1864815-5",
      logo: "https://picsum.photos/seed/entrepreneur1/200",
      period: "03/2017 - 08/2017",
      location: "Helsinki",
      description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta. Laitteisto- ja ohjelmistoasennustehtävät.",
      skills: ["Mac OS", "Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Back-End Web Development", "Viestintä"]
    },
    {
      title: "Yrittäjä",
      company: "Gimlet OÜ",
      logo: "https://picsum.photos/seed/entrepreneur2/200",
      period: "03/2016 - 02/2017",
      location: "Tallinna, Viro",
      description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta.",
      skills: ["Mac OS", "Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Back-End Web Development", "Viestintä"]
    },
    {
      title: "Yrittäjä",
      company: "Black Bunny Ky",
      logo: "https://picsum.photos/seed/entrepreneur3/200",
      period: "09/2014 - 02/2016",
      location: "Helsinki, Suomi",
      description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta.",
      skills: ["Mac OS", "Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Back-End Web Development", "Viestintä"]
    },
    {
      title: "Ylläpitäjä",
      company: "Riemurasia Oy",
      logo: "https://www.riemurasia.net/favicon.ico",
      period: "05/2010 - 08/2014",
      location: "Helsinki, Suomi",
      description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta.",
      skills: ["Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Tiimityö", "Viestintä"]
    },
    {
      title: "Varastotyöntekijä",
      company: "Kouvola cargo handling",
      logo: "https://picsum.photos/seed/storage1/200",
      period: "09/2003 - 03/2008",
      location: "Kouvola",
      description: "Trukin ajo, tavaroiden keräily, tavaroiden lastaus ja purku käsin tai trukkia käyttäen. Saapuvan tavaran skannaus.",
      skills: ["Suomi", "Suullinen viestintä", "Sosiaaliset taidot", "Tiimityö"]
    },
    {
      title: "Varastotyöntekijä",
      company: "Mika Honkanen Oy",
      logo: "https://picsum.photos/seed/storage2/200",
      period: "07/2001 - 06/2002",
      location: "Kouvola",
      description: "Varastotyö, tavaroiden lastaus ja purku käsin, trukkikuskien avustaminen rahdin lastauksessa ja purussa.",
      skills: ["Suomi", "Suullinen viestintä", "Sosiaaliset taidot", "Tiimityö"]
    }
  ];

  const skills = [
    { category: "Pilvi & Infra", items: ["Azure Cloud", "Microsoft Azure", "M365 Hallinta", "Azure Logic Apps", "IAM", "Active Directory", "SaaS", "Proxmox"] },
    { category: "Kyberturvallisuus", items: ["Information Security", "Cybersecurity", "SIEM", "Incident Response", "Security Management"] },
    { category: "Verkot", items: ["DNS / DHCP", "Network Security", "WLAN / LAN", "Network Architecture", "Protocols"] },
    { category: "Kehitys & Työkalut", items: ["Power Automate", "Power Apps", "Git", "DevOps", "PowerShell", "HTML / CSS", "WordPress"] },
    { category: "Luova työ & AI", items: ["Graafinen suunnittelu", "Generatiivisen keinoälyn edistynyt käyttö", "vibe-coding"] },
    { category: "Hallinta & Koulutus", items: ["Henkilöstön koulutus", "Tietohallinnon tehtävät", "Potilastietojärjestelmän ylläpito"] },
    { category: "Käyttöjärjestelmät", items: ["Windows 10/11", "Mac OS", "Linux", "Android", "iOS"] },
    { category: "Kielet", items: ["Suomi (Äidinkieli)", "Englanti (Erinomainen)"] }
  ];

  const hobbies = [
    "Linux", "Videopelit", "Koiran ulkoiluttaminen", "Lenkkeily", "Kokkaaminen", "Uinti"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Työkokemus</h2>
          <div className="h-1.5 w-20 bg-accent rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 border-l-2 border-gray-100 hover:border-accent transition-colors group"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-gray-200 group-hover:border-accent transition-colors"></div>
                
                <div className="flex flex-wrap items-center gap-4 mb-2">
                  <span className="text-sm font-bold text-accent">{exp.period}</span>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={14} />
                    {exp.location}
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Briefcase size={16} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  {exp.logo && (
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-xl border border-gray-100 p-2 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                      <img 
                        src={exp.logo} 
                        alt={exp.company} 
                        className="max-w-full max-h-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-gray-50 text-gray-500 text-xs rounded-full border border-gray-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            <h3 className="text-xl font-bold mb-6">Osaaminen</h3>
            {skills.map((skillGroup, index) => (
              <div key={index} className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">{skillGroup.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map(item => (
                    <span key={item} className="px-3 py-1.5 bg-white text-primary text-sm font-medium rounded-lg shadow-sm border border-gray-100">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="p-6 bg-accent/5 rounded-2xl border border-accent/10">
              <div className="flex items-center gap-2 mb-4">
                <Heart size={18} className="text-accent" />
                <h3 className="text-lg font-bold">Harrastukset</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {hobbies.map(hobby => (
                  <span key={hobby} className="px-3 py-1.5 bg-white text-gray-600 text-sm font-medium rounded-lg shadow-sm border border-gray-100">
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CV;
