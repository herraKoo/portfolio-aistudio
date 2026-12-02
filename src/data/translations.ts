export type Language = 'fi' | 'en';

export interface ExperienceItem {
  title: string;
  company: string;
  logo: string;
  period: string;
  duration: string;
  location: string;
  description: string;
  skills: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface EducationProgressMilestone {
  label: string;
  credits: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface EducationProgress {
  completed: number;
  total: number;
  unit: string;
  title: string;
  remainingText: string;
  milestones: EducationProgressMilestone[];
}

export interface EducationItem {
  degree: string;
  school: string;
  logo: string;
  period: string;
  status: 'ongoing' | 'completed';
  description: string;
  progress?: EducationProgress;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  id: string;
  badge?: string;
  url?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryKey: string;
  image: string;
  description: string;
  details: string;
  tasks: string[];
  tags: string[];
  link: string;
  github: string;
}

export interface TranslationData {
  nav: {
    home: string;
    cv: string;
    education: string;
    portfolio: string;
    menuLabel: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
    lightMode: string;
    darkMode: string;
    on: string;
    off: string;
  };
  lang: {
    selectLanguage: string;
    fi: string;
    en: string;
    fiShort: string;
    enShort: string;
  };
  hero: {
    badge: string;
    name: string;
    subtitle: string;
    explore: string;
    contact: string;
    experienceYears: string;
    experienceLabel: string;
    viewCv: string;
    viewEducation: string;
    viewPortfolio: string;
    certsCountLabel: string;
    projectsCountLabel: string;
    ongoingLabel: string;
    highlightsAriaLabel: string;
  };
  cv: {
    title: string;
    skillsTitle: string;
    hobbiesTitle: string;
    printCV: string;
    printSubtitle: string;
    contactEmail: string;
    contactLocation: string;
    contactLinkedIn: string;
    experiences: ExperienceItem[];
    skills: SkillCategory[];
    hobbies: string[];
  };
  education: {
    title: string;
    eduSectionTitle: string;
    ongoingTitle: string;
    completedTitle: string;
    certSectionTitle: string;
    items: EducationItem[];
    certificates: CertificateItem[];
    closeModal: string;
    viewOriginal: string;
  };
  portfolio: {
    title: string;
    gallerySubtitle: string;
    allCategory: string;
    categories: string[];
    projects: ProjectItem[];
    projectDescription: string;
    keyTasks: string[];
    keyTasksTitle: string;
    backToGallery: string;
    prevProject: string;
    nextProject: string;
    overviewTitle: string;
    technologiesTitle: string;
    viewFullImage: string;
    viewProject: string;
    categoryLabel: string;
    focusLabel: string;
    focusValue: string;
  };
  footer: {
    rights: string;
    madeWith: string;
    using: string;
  };
}

/**
 * Calculates employment duration dynamically by comparing start date to the present date.
 * Counts elapsed months inclusively in standard CV / LinkedIn format.
 */
export function calculateCurrentDuration(startDate: Date, lang: Language): string {
  const now = new Date();
  
  let totalMonths = (now.getFullYear() - startDate.getFullYear()) * 12 + (now.getMonth() - startDate.getMonth()) + 1;
  if (totalMonths < 1) totalMonths = 1;
  
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  
  if (lang === 'fi') {
    if (years > 0 && months > 0) {
      return `${years} v ${months} kk`;
    } else if (years > 0) {
      return `${years} v`;
    } else {
      return `${months} kk`;
    }
  } else {
    const yrLabel = years === 1 ? 'yr' : 'yrs';
    const moLabel = months === 1 ? 'mo' : 'mos';
    if (years > 0 && months > 0) {
      return `${years} ${yrLabel} ${months} ${moLabel}`;
    } else if (years > 0) {
      return `${years} ${yrLabel}`;
    } else {
      return `${months} ${moLabel}`;
    }
  }
}

export const translations: Record<Language, TranslationData> = {
  fi: {
    nav: {
      home: 'Koti',
      cv: 'CV',
      education: 'Koulutus',
      portfolio: 'Portfolio',
      menuLabel: 'Valikko',
    },
    theme: {
      switchToLight: 'Vaihda vaaleaan teemaan',
      switchToDark: 'Vaihda tummaan teemaan',
      lightMode: 'Vaalea tila',
      darkMode: 'Tumma tila',
      on: 'Päällä',
      off: 'Pois',
    },
    lang: {
      selectLanguage: 'Valitse kieli',
      fi: 'Suomi',
      en: 'Englanti',
      fiShort: 'FI',
      enShort: 'EN',
    },
    hero: {
      badge: 'IT-asiantuntija & Integraatio-osaaja',
      name: 'Kimmo Näveri',
      subtitle: 'Erikoistunut ICT-infrastruktuuriin, kyberturvallisuuteen ja tietohallinnon projekteihin. Innostun uusien teknologioiden käyttöönotosta sekä henkilöstön kouluttamisesta, jotta modernit ratkaisut saadaan aidosti toimimaan osana arkea.',
      explore: 'Katso projektit',
      contact: 'Ota yhteyttä',
      experienceYears: '5+ Vuotta',
      experienceLabel: 'Kokemusta',
      viewCv: 'Avaa CV & työkokemus',
      viewEducation: 'Katso koulutus',
      viewPortfolio: 'Selaa projekteja',
      certsCountLabel: 'sertifikaattia',
      projectsCountLabel: 'projektia',
      ongoingLabel: 'Meneillään',
      highlightsAriaLabel: 'Sivuston pääosiot',
    },
    cv: {
      title: 'Työkokemus',
      skillsTitle: 'Osaaminen',
      hobbiesTitle: 'Harrastukset',
      printCV: 'Tulosta CV',
      printSubtitle: 'IT-asiantuntija & Integraatio-osaaja',
      contactEmail: 'kimmo.naveri@gmail.com',
      contactLocation: 'Helsinki, Suomi',
      contactLinkedIn: 'linkedin.com/in/kimmonaveri',
      experiences: [
        {
          title: "Tietohallinnon assistentti",
          company: "Orton Oy",
          logo: "/orton-logo.svg",
          period: "01/2024 - Nykyhetki",
          get duration() {
            return calculateCurrentDuration(new Date(2024, 0, 1), 'fi');
          },
          location: "Helsinki",
          description: "Potilastietojärjestelmän ylläpito, M365-koulutukset, tietoturvatiimin jäsenyys, kyberturvallisuusdokumentaation rakentaminen, IT-infran modernisointiprojektit sekä työvälinehankinnat ja niiden tarvekartoitukset.",
          skills: ["M365", "Tietoturva", "Kyberturvallisuus", "IT Infra", "Työvälinehankinnat", "Tarvekartoitus"]
        },
        {
          title: "Trainee – integration engineer",
          company: "Paulig Oy",
          logo: "/paulig-logo.svg",
          period: "04/2023 - 10/2023",
          duration: "6 kk",
          location: "Helsinki",
          description: "Azure Logic Apps ja Function Apps -työnkulkujen seuranta, luonti ja testaus kansainvälisessä integraatiotiimissä.",
          skills: ["Azure Logic Apps", "Function Apps", "Integraatiot", "Cloud"]
        },
        {
          title: "Järjestelmäasiantuntija – turvatulostuspalvelut",
          company: "Office Innovations Finland Oy",
          logo: "/oif-logo.svg",
          period: "08/2021 - 01/2023",
          duration: "1 v 6 kk",
          location: "Espoo",
          description: "L2-tason tuki, turvatulostuspalveluiden asennus ja hallinnointi, monitoimilaitteiden monitorointi sekä M365 ja Active Directory ylläpito.",
          skills: ["L2 Support", "Active Directory", "M365", "Print Services"]
        },
        {
          title: "Järjestelmäasiantuntija – työasematuki",
          company: "Hilla IT (aiemmin Faktory Oy)",
          logo: "/hilla-it-logo.svg",
          period: "11/2017 - 07/2021",
          duration: "3 v 9 kk",
          location: "Espoo",
          description: "Service Desk -työskentely, M365-ympäristöjen hallinta, Azure AD, Intune, Autopilot, MDM ja työasemien valvonta.",
          skills: ["Intune", "Azure AD", "Autopilot", "MDM", "Service Desk"]
        },
        {
          title: "Yrittäjä",
          company: "Näveri Kimmo Tapani 1864815-5",
          logo: "/kimmo-naveri-logo.svg",
          period: "03/2017 - 08/2017",
          duration: "6 kk",
          location: "Helsinki",
          description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta. Laitteisto- ja ohjelmistoasennustehtävät.",
          skills: ["Mac OS", "Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Back-End Web Development", "Viestintä"]
        },
        {
          title: "Yrittäjä",
          company: "Gimlet OÜ",
          logo: "/gimlet-logo.svg",
          period: "03/2016 - 02/2017",
          duration: "1 v",
          location: "Tallinna, Viro",
          description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta.",
          skills: ["Mac OS", "Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Back-End Web Development", "Viestintä"]
        },
        {
          title: "Yrittäjä",
          company: "Black Bunny Ky",
          logo: "/black-bunny-logo.svg",
          period: "09/2014 - 02/2016",
          duration: "1 v 6 kk",
          location: "Helsinki, Suomi",
          description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta.",
          skills: ["Mac OS", "Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Back-End Web Development", "Viestintä"]
        },
        {
          title: "Ylläpitäjä",
          company: "Riemurasia Oy",
          logo: "/riemurasia-logo.svg",
          period: "05/2010 - 08/2014",
          duration: "4 v 4 kk",
          location: "Helsinki, Suomi",
          description: "Web-ylläpito, web-kehitys, graafinen suunnittelu, asiakaspalvelu, sosiaalisen median sisällönhallinta.",
          skills: ["Suomi", "Microsoft Products", "Customer Engagement", "Englanti", "Ongelmanratkaisu", "Tiimityö", "Viestintä"]
        },
        {
          title: "Varastotyöntekijä",
          company: "Kouvola cargo handling",
          logo: "/kouvola-cargo-logo.svg",
          period: "09/2003 - 03/2008",
          duration: "4 v 7 kk",
          location: "Kouvola",
          description: "Trukin ajo, tavaroiden keräily, tavaroiden lastaus ja purku käsin tai trukkia käyttäen. Saapuvan tavaran skannaus.",
          skills: ["Suomi", "Suullinen viestintä", "Sosiaaliset taidot", "Tiimityö"]
        },
        {
          title: "Varastotyöntekijä",
          company: "Mika Honkanen Oy",
          logo: "/mika-honkanen-logo.svg",
          period: "07/2001 - 06/2002",
          duration: "1 v",
          location: "Kouvola",
          description: "Varastotyö, tavaroiden lastaus ja purku käsin, trukkikuskien avustaminen rahdin lastauksessa ja purussa.",
          skills: ["Suomi", "Suullinen viestintä", "Sosiaaliset taidot", "Tiimityö"]
        }
      ],
      skills: [
        { category: "Pilvi & Infra", items: ["Azure Cloud", "Microsoft Azure", "M365 Hallinta", "Azure Logic Apps", "IAM", "Active Directory", "SaaS", "Proxmox"] },
        { category: "Kyberturvallisuus", items: ["Information Security", "Cybersecurity", "SIEM", "Incident Response", "Security Management"] },
        { category: "Verkot", items: ["DNS / DHCP", "Network Security", "WLAN / LAN", "Network Architecture", "Protocols"] },
        { category: "Kehitys & Työkalut", items: ["Power Automate", "Power Apps", "Git", "DevOps", "PowerShell", "HTML / CSS", "WordPress"] },
        { category: "Generatiivinen AI & Luova työ", items: ["Google AI Studio", "Generatiivinen tekoäly (harrastus)", "vibe-coding", "Prompt Engineering", "Graafinen suunnittelu"] },
        { category: "Hallinta & Koulutus", items: ["Henkilöstön koulutus", "Tietohallinnon tehtävät", "Potilastietojärjestelmän ylläpito"] },
        { category: "Käyttöjärjestelmät", items: ["Windows 10/11", "Mac OS", "Linux", "Android", "iOS"] },
        { category: "Kielet", items: ["Suomi (Äidinkieli)", "Englanti (Erinomainen)"] }
      ],
      hobbies: [
        "Generatiivinen tekoäly & vibe-coding", "Linux", "Videopelit", "Koiran ulkoiluttaminen", "Lenkkeily", "Kokkaaminen", "Uinti"
      ]
    },
    education: {
      title: "Koulutus & Sertifikaatit",
      eduSectionTitle: "Koulutus",
      ongoingTitle: "Meneillään",
      completedTitle: "Suoritetut",
      certSectionTitle: "Sertifikaatit",
      items: [
        {
          degree: "Tradenomi (Tietojenkäsittely)",
          school: "Haaga-Helia ammattikorkeakoulu",
          logo: "/haaga-helia-logo.svg",
          period: "2026 - 2028",
          status: "ongoing",
          description: "Tietojenkäsittelyn tradenomiopinnot erikoistuen ICT-infrastruktuuriin ja pilvipalveluihin. Siirryin XAMK:ista siirtohaulla Haaga-Heliaan, jonka monipuolinen ja käytännönläheinen kurssitarjonta vastaa erinomaisesti ammatillista kiinnostustani infra- ja pilviteknologioihin.",
          progress: {
            completed: 139,
            total: 210,
            unit: "op",
            title: "Opintojen edistyminen",
            remainingText: "Enää 71 op jäljellä valmistumiseen",
            milestones: [
              { label: "Aloitus", credits: "0 op", status: "completed" },
              { label: "Puoliväli", credits: "105 op", status: "completed" },
              { label: "Nykyhetki", credits: "139 op", status: "current" },
              { label: "Valmistuminen", credits: "210 op", status: "upcoming" }
            ]
          }
        },
        {
          degree: "Cyber Master",
          school: "Management Institute Finland",
          logo: "/mif-logo.svg",
          period: "2024 - 2026",
          status: "completed",
          description: "Kyberturvallisuuden asiantuntijakoulutus."
        },
        {
          degree: "Tradenomi (Tietojenkäsittely)",
          school: "Kaakkois-Suomen Ammattikorkeakoulu (XAMK)",
          logo: "/xamk-logo.svg",
          period: "2025 - 2026",
          status: "completed",
          description: "Tietojenkäsittelyn AMK-opinnot ohjelmistokehityksen pääaineessa. Vahva pohja sovelluskehitykseen, ohjelmointiin sekä modernien IT-ratkaisujen perusteisiin ennen siirtymistä syventämään ICT-infra- ja pilviosaamista."
        },
        {
          degree: "Datanomi (Järjestelmäasiantuntija)",
          school: "Amiedu",
          logo: "/amiedu-logo.svg",
          period: "2018 - 2019",
          status: "completed",
          description: "Ammatillinen perustutkinto järjestelmäasiantuntijaksi."
        }
      ],
      certificates: [
        {
          title: "Microsoft 365 Certified: Fundamentals (MS-900)",
          issuer: "Microsoft",
          date: "2020",
          id: "MS-900",
          badge: "/microsoft-365-fundamentals-badge.svg",
          url: "https://www.credly.com/badges/4a5a96d9-5d5a-49b5-8cc3-87f3130a34b3"
        },
        {
          title: "Microsoft Power Platform Fundamentals",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-pp-fundamentals.svg",
          url: "https://ek-msc-citizen-develop1.web.app/graphics/icons/pp-fundamentals-badge.png"
        },
        {
          title: "Practical AI",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-practical-ai.svg",
          url: "https://ek-msc-practical-ai.web.app/graphics/icons/practical-ai-badge.png"
        },
        {
          title: "Cybersecurity Architect",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-cybersecurity-architect.svg",
          url: "https://ek-msc-cybersecurity-architect.web.app/graphics/icons/kamk-cybersecurity-architect-badge.png"
        },
        {
          title: "Azure Security Technologies",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-azure-security.svg",
          url: "https://ek-msc-azure-security.web.app/graphics/icons/kamk-azure-security-technologies-badge.png"
        },
        {
          title: "Azure Administrator",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-azure-administrator.svg",
          url: "https://ek-msc-azure-administrator.web.app/graphics/icons/kamk-azure-administrator-badge.png"
        },
        {
          title: "Cybersecurity Fundamentals",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-cybersecurity-fundamentals.svg",
          url: "https://ek-msc-cybersecurity-fundamentals.web.app/graphics/icons/kamk-cybersecurity-fundamentals-badge.png"
        },
        {
          title: "Azure Fundamentals",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-azure-fundamentals.svg",
          url: "https://ek-msc-azure-fundamentals.web.app/graphics/icons/kamk-azure-fundamentals-badge.png"
        },
        {
          title: "Elements of Cloud & Cybersecurity",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-cloud-and-cybersecurity.svg",
          url: "https://ek-msc-cloud-and-cybersecurity.web.app/graphics/icons/kamk-elements-of-cloud-and-cybersecurity-badge.png"
        },
        {
          title: "Integration Academy",
          issuer: "Saranen Oy / Paulig Group Oy",
          date: "2023",
          id: "Software Integration"
        }
      ],
      closeModal: "Sulje",
      viewOriginal: "Avaa alkuperäinen"
    },
    portfolio: {
      title: "Projektigalleria",
      gallerySubtitle: "Valikoituja IT-infrastruktuurin, pilvipalveluiden, tietohallinnon ja modernin teknologian projekteja.",
      allCategory: "Kaikki",
      categories: ["Infrastruktuuri", "Pilvipalvelut", "Tietohallinto", "Palvelunhallinta", "Työasematuki", "Generatiivinen AI"],
      projects: [
        {
          id: "tietohallinto-koordinointi",
          title: "Tietohallinnon tehtävät & Sidosryhmäkoordinointi",
          category: "Tietohallinto",
          categoryKey: "Tietohallinto",
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
          description: "Sidosryhmien välinen koordinointi uusien digitaalisten palveluiden ja ICT-infrastruktuurin modernisoinnin saralla sekä työvälinehankintojen tarvekartoitus.",
          details: "Tietohallinnon vastuualueeseeni kuuluu tiivis yhteistyö ja koordinointi organisaation eri sidosryhmien kanssa, mukaan lukien sisäiset osastot, loppukäyttäjät sekä ulkoiset ICT-palveluntarjoajat ja laitetoimittajat. Toimin aktiivisesti uusien digitaalisten palveluiden käyttöönotoissa ja arvioinneissa, ICT-infrastruktuurin modernisointihankkeissa sekä työvälineiden ja laitteistojen tarvekartoituksissa ja hankintaprosesseissa. Varmistan, että uudet ratkaisut vastaavat tiukkoja tietoturva- ja toimintavarmuusvaatimuksia ja tukevat arjen sujuvuutta.",
          tasks: [
            "Sidosryhmäyhteistyö ja koordinointi (liiketoiminta, loppukäyttäjät, ICT-toimittajat)",
            "Uusien palveluiden ja ohjelmistojen tarvekartoitus ja käyttöönotto",
            "ICT-infrastruktuurin modernisointihankkeiden koordinointi ja seuranta",
            "Työvälinehankinnat, laitetarpeiden kartoitus ja elinkaarihallinta",
            "Tietoturvan ja yhtenäisten IT-käytäntöjen varmistaminen hankinnoissa"
          ],
          tags: ["Tietohallinto", "Sidosryhmät", "ICT Infra", "Hankinnat", "Tarvekartoitus", "Modernisointi"],
          link: "#",
          github: "#"
        },
        {
          id: "google-ai-studio-portfolio",
          title: "AI-avusteinen Portfoliosivusto",
          category: "Generatiivinen AI",
          categoryKey: "Generatiivinen AI",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
          description: "Tämä moderni portfoliosivusto on suunniteltu ja toteutettu hyödyntäen Google AI Studiota ja generatiivista tekoälyä (vibe-coding & nopea prototypointi).",
          details: "Tämä portfoliosivusto on rakennettu harrastusmielessä generatiivisen tekoälyn ja Google AI Studion edistyneillä työkaluilla. Projekti havainnollistaa modernia AI-avusteista 'vibe-coding'-kehitysotetta, jossa tekoälyagentteja ohjataan tarkalla arkkitehtuuriohjauksella. Sivusto sisältää modulaarisen React 19- ja TypeScript-arkkitehtuurin, täyden suomi/englanti-kaksikielisyyden (i18n), esteettisen tumman/vaalean teeman sekä erityisen A4-optimoidun tulostus- ja PDF-muotoilun ansioluettelolle. Harrastuneisuus AI-työkaluihin yhdistää vahvan IT-infrastruktuuriosaamisen luovaan ja ketterään kokeilunhaluun.",
          tasks: [
            "Nopea arkkitehtuurisuunnittelu ja toteutus Google AI Studiolla",
            "Moderni React 19, TypeScript ja Tailwind CSS -käyttöliittymä",
            "Kaksikielisyys (FI / EN) ja saavutettava kielenvaihto ilman sivun uudelleenlatausta",
            "A4-standardin mukainen tulostus- ja PDF-muotoilu (print stylesheet)"
          ],
          tags: ["Google AI Studio", "Generative AI", "vibe-coding", "React", "TypeScript", "Tailwind CSS"],
          link: "#",
          github: "#"
        },
        {
          id: "it-infra-modernization",
          title: "IT-infran modernisointi",
          category: "Infrastruktuuri",
          categoryKey: "Infrastruktuuri",
          image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
          description: "Pilvipohjaisten yhteistyöratkaisujen käyttöönotto, vanhentuneista ja heikosti hallittavista järjestelmistä luopuminen, palvelinmuutosten koordinointi sekä henkilöstön SaaS-koulutus Orton Oy:llä.",
          details: "Orton Oy:llä otettiin moderneja pilvipohjaisia ratkaisuja käyttöön helpottamaan tiedostojen yhteiskäyttöä sekä luopumaan perinteisistä ei niin tietoturvallisista ratkaisuista, mitkä olivat nykymittapuulla vanhentuneita sekä kömpelöitä ja joiden tietoturvaa sekä pääsynhallintaa oli todella hankalaa kontrolloida. Palvelinympäristöjen muokkaamisessa olin mukana nimenomaan tietohallintoperspektiivistä koordinoimassa muutoksia ulkoisten yhteistyökumppanien kanssa sekä osallistuin aktiivisesti henkilöstön kouluttamiseen modernien SaaS-sovellusten käytössä.",
          tasks: [
            "Pilvipohjaisten tiedostojen ja yhteistyökalujen käyttöönotto",
            "Luopuminen vanhentuneista ja kömpelöistä perinteisistä ratkaisuista",
            "Tietoturvan ja pääsynhallinnan kontrollin parantaminen",
            "Palvelinympäristön muutosten koordinointi tietohallintoperspektiivistä ulkoisten IT-kumppanien kanssa",
            "Henkilöstön koulutus ja perehdytys modernien SaaS-sovellusten hyödyntämiseen"
          ],
          tags: ["Orton", "Pilvisiirtymä", "SaaS", "Tietohallinto", "Pääsynhallinta", "Koulutus", "IT-infra"],
          link: "#",
          github: "#"
        },
        {
          id: "azure-logic-apps",
          title: "Azure Logic Apps Integraatiot",
          category: "Pilvipalvelut",
          categoryKey: "Pilvipalvelut",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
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
          id: "secure-print",
          title: "Turvatulostusjärjestelmät",
          category: "Palvelunhallinta",
          categoryKey: "Palvelunhallinta",
          image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1200&q=80",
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
          id: "m365-intune",
          title: "M365 & Intune Käyttöönotto",
          category: "Työasematuki",
          categoryKey: "Työasematuki",
          image: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=1200&q=80",
          description: "Kumppaniyritysten M365-pilvisiirtymät, SharePoint-sivustojen ja pääsynhallinnan rakentaminen, infran tietoturva, Microsoft Autopilot- ja Intune MDM -käyttöönotot sekä käyttäjätuki etänä ja paikan päällä.",
          details: "Osallistuin usean kumppaniyrityksen siirtymiseen M365-palveluihin sekä pilviratkaisujen käyttöönottoon. Projekti- ja ylläpitotyössä pystytettiin asiakasyrityksille SharePoint-sivustoja sekä huolehdittiin kattavasta pääsynhallinnasta, yhteistyökumppanien laitteiden ja infran tietoturvasta sekä opastettiin loppukäyttäjiä ongelmatilanteissa niin etänä kuin paikan päällä aina tarpeen mukaan. Asiakasyrityksille otettiin myös käyttöön moderneja, silloin aivan uusia ratkaisuja, kuten Microsoft Autopilot -laitteiden käyttöönottopalvelua sekä Intune MDM -mobiililaitehallintaa, jotka mahdollistivat työasemien ja mobiililaitteiden vaivattoman elinkaarenhallinnan sekä turvallisen käytön monipuolisissa työympäristöissä.",
          tasks: [
            "M365-pilvisiirtymät ja pilvipalveluiden käyttöönotot useille kumppaniyrityksille",
            "SharePoint-sivustojen pystytys, rakenne ja roolipohjainen pääsynhallinta",
            "Yhteistyökumppanien laitekannan ja infran tietoturvasta huolehtiminen",
            "Microsoft Autopilot -käyttöönotot laitteiden automaattiseen zero-touch-esiasennukseen",
            "Microsoft Intune MDM -mobiililaitehallinnan konfigurointi ja laitteiden elinkaarenhallinta",
            "Loppukäyttäjien opastus ja lähituki ongelmatilanteissa etänä sekä paikan päällä"
          ],
          tags: ["M365", "Microsoft Intune", "Windows Autopilot", "SharePoint", "MDM", "Pääsynhallinta", "Lähituki", "Tietoturva"],
          link: "#",
          github: "#"
        }
      ],
      projectDescription: "Projektin kuvaus",
      keyTasksTitle: "Keskeiset tehtävät",
      keyTasks: [],
      backToGallery: "Takaisin projektigalleriaan",
      prevProject: "Edellinen projekti",
      nextProject: "Seuraava projekti",
      overviewTitle: "Projektin yleiskatsaus",
      technologiesTitle: "Teknologiat & Avainsanat",
      viewFullImage: "Avaa kuva suurempana",
      viewProject: "Avaa esittely",
      categoryLabel: "Kategoria",
      focusLabel: "Pääpaino",
      focusValue: "IT-infra & Digitalisaatio"
    },
    footer: {
      rights: "Kaikki oikeudet pidätetään.",
      madeWith: "Tehty",
      using: "käyttäen Reactia & Tailwindia"
    }
  },
  en: {
    nav: {
      home: 'Home',
      cv: 'CV',
      education: 'Education',
      portfolio: 'Portfolio',
      menuLabel: 'Menu',
    },
    theme: {
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      on: 'On',
      off: 'Off',
    },
    lang: {
      selectLanguage: 'Select language',
      fi: 'Finnish',
      en: 'English',
      fiShort: 'FI',
      enShort: 'EN',
    },
    hero: {
      badge: 'IT Specialist & Integration Engineer',
      name: 'Kimmo Näveri',
      subtitle: 'Specialized in ICT infrastructure, cybersecurity, and IT administration projects. Passionate about adopting new technologies and empowering teams through training so modern tools seamlessly support everyday work.',
      explore: 'View Projects',
      contact: 'Get in Touch',
      experienceYears: '5+ Years',
      experienceLabel: 'Experience',
      viewCv: 'Open CV & Experience',
      viewEducation: 'View Education',
      viewPortfolio: 'Browse Projects',
      certsCountLabel: 'certifications',
      projectsCountLabel: 'projects',
      ongoingLabel: 'In Progress',
      highlightsAriaLabel: 'Main portfolio sections',
    },
    cv: {
      title: 'Work Experience',
      skillsTitle: 'Skills & Expertise',
      hobbiesTitle: 'Hobbies & Interests',
      printCV: 'Print CV',
      printSubtitle: 'IT Specialist & Integration Engineer',
      contactEmail: 'kimmo.naveri@gmail.com',
      contactLocation: 'Helsinki, Finland',
      contactLinkedIn: 'linkedin.com/in/kimmonaveri',
      experiences: [
        {
          title: "IT Administration Assistant",
          company: "Orton Oy",
          logo: "/orton-logo.svg",
          period: "01/2024 - Present",
          get duration() {
            return calculateCurrentDuration(new Date(2024, 0, 1), 'en');
          },
          location: "Helsinki, Finland",
          description: "Electronic health record system administration, staff M365 training, information security team member, building cybersecurity documentation, contributing to IT infrastructure modernization projects, and hardware/equipment procurement along with needs assessments.",
          skills: ["M365", "Information Security", "Cybersecurity", "IT Infra", "Hardware Procurement", "Needs Assessment"]
        },
        {
          title: "Trainee – Integration Engineer",
          company: "Paulig Oy",
          logo: "/paulig-logo.svg",
          period: "04/2023 - 10/2023",
          duration: "6 mos",
          location: "Helsinki, Finland",
          description: "Monitoring, authoring, and testing Azure Logic Apps and Function Apps workflows within an international integration team.",
          skills: ["Azure Logic Apps", "Function Apps", "Integrations", "Cloud"]
        },
        {
          title: "Systems Specialist – Secure Print Services",
          company: "Office Innovations Finland Oy",
          logo: "/oif-logo.svg",
          period: "08/2021 - 01/2023",
          duration: "1 yr 6 mos",
          location: "Espoo, Finland",
          description: "Tier 2 technical support, deploying and managing secure print environments, multifunction fleet monitoring, and M365 and Active Directory maintenance.",
          skills: ["Tier 2 Support", "Active Directory", "M365", "Print Services"]
        },
        {
          title: "Systems Specialist – Endpoint Support",
          company: "Hilla IT (formerly Faktory Oy)",
          logo: "/hilla-it-logo.svg",
          period: "11/2017 - 07/2021",
          duration: "3 yrs 9 mos",
          location: "Espoo, Finland",
          description: "Service Desk operations, Microsoft 365 tenant management, Azure AD, Microsoft Intune, Autopilot provisioning, MDM, and workstation monitoring.",
          skills: ["Intune", "Azure AD", "Autopilot", "MDM", "Service Desk"]
        },
        {
          title: "Entrepreneur",
          company: "Näveri Kimmo Tapani 1864815-5",
          logo: "/kimmo-naveri-logo.svg",
          period: "03/2017 - 08/2017",
          duration: "6 mos",
          location: "Helsinki, Finland",
          description: "Web administration, web development, graphic design, customer service, social media content management. Hardware and software installations.",
          skills: ["macOS", "Finnish", "Microsoft Products", "Customer Engagement", "English", "Problem Solving", "Back-End Web Development", "Communication"]
        },
        {
          title: "Entrepreneur",
          company: "Gimlet OÜ",
          logo: "/gimlet-logo.svg",
          period: "03/2016 - 02/2017",
          duration: "1 yr",
          location: "Tallinn, Estonia",
          description: "Web administration, web development, graphic design, customer service, social media content management.",
          skills: ["macOS", "Finnish", "Microsoft Products", "Customer Engagement", "English", "Problem Solving", "Back-End Web Development", "Communication"]
        },
        {
          title: "Entrepreneur",
          company: "Black Bunny Ky",
          logo: "/black-bunny-logo.svg",
          period: "09/2014 - 02/2016",
          duration: "1 yr 6 mos",
          location: "Helsinki, Finland",
          description: "Web administration, web development, graphic design, customer service, social media content management.",
          skills: ["macOS", "Finnish", "Microsoft Products", "Customer Engagement", "English", "Problem Solving", "Back-End Web Development", "Communication"]
        },
        {
          title: "Administrator",
          company: "Riemurasia Oy",
          logo: "/riemurasia-logo.svg",
          period: "05/2010 - 08/2014",
          duration: "4 yrs 4 mos",
          location: "Helsinki, Finland",
          description: "Web administration, web development, graphic design, customer service, community and content moderation.",
          skills: ["Finnish", "Microsoft Products", "Customer Engagement", "English", "Problem Solving", "Teamwork", "Communication"]
        },
        {
          title: "Warehouse Worker",
          company: "Kouvola cargo handling",
          logo: "/kouvola-cargo-logo.svg",
          period: "09/2003 - 03/2008",
          duration: "4 yrs 7 mos",
          location: "Kouvola, Finland",
          description: "Forklift operation, picking goods, loading and unloading freight manually or with forklift equipment. Barcode scanning incoming logistics.",
          skills: ["Finnish", "Oral Communication", "Interpersonal Skills", "Teamwork"]
        },
        {
          title: "Warehouse Worker",
          company: "Mika Honkanen Oy",
          logo: "/mika-honkanen-logo.svg",
          period: "07/2001 - 06/2002",
          duration: "1 yr",
          location: "Kouvola, Finland",
          description: "Warehouse logistics, manual loading and unloading of cargo, assisting forklift operators in handling goods.",
          skills: ["Finnish", "Oral Communication", "Interpersonal Skills", "Teamwork"]
        }
      ],
      skills: [
        { category: "Cloud & Infrastructure", items: ["Azure Cloud", "Microsoft Azure", "M365 Admin", "Azure Logic Apps", "IAM", "Active Directory", "SaaS", "Proxmox"] },
        { category: "Cybersecurity", items: ["Information Security", "Cybersecurity", "SIEM", "Incident Response", "Security Management"] },
        { category: "Networking", items: ["DNS / DHCP", "Network Security", "WLAN / LAN", "Network Architecture", "Protocols"] },
        { category: "Development & Tools", items: ["Power Automate", "Power Apps", "Git", "DevOps", "PowerShell", "HTML / CSS", "WordPress"] },
        { category: "Generative AI & Creative", items: ["Google AI Studio", "Generative AI (Hobby & Prototyping)", "vibe-coding", "Prompt Engineering", "Graphic Design"] },
        { category: "Governance & Training", items: ["Staff Training", "IT Administration", "EHR System Maintenance"] },
        { category: "Operating Systems", items: ["Windows 10/11", "macOS", "Linux", "Android", "iOS"] },
        { category: "Languages", items: ["Finnish (Native)", "English (Fluent / Professional)"] }
      ],
      hobbies: [
        "Generative AI & vibe-coding", "Linux", "Video games", "Dog walking", "Jogging", "Cooking", "Swimming"
      ]
    },
    education: {
      title: "Education & Certifications",
      eduSectionTitle: "Education",
      ongoingTitle: "In Progress",
      completedTitle: "Completed",
      certSectionTitle: "Certifications",
      items: [
        {
          degree: "Bachelor of Business Administration (BBA) – IT",
          school: "Haaga-Helia University of Applied Sciences",
          logo: "/haaga-helia-logo.svg",
          period: "2026 - 2028",
          status: "ongoing",
          description: "BBA in Business Information Technology, specializing in ICT Infrastructure and Cloud Services. Transferred from XAMK via the official transfer application system to take advantage of Haaga-Helia's comprehensive curriculum directly aligned with ICT infrastructure and cloud computing.",
          progress: {
            completed: 139,
            total: 210,
            unit: "ECTS",
            title: "Degree Progress",
            remainingText: "Only 71 ECTS remaining until graduation",
            milestones: [
              { label: "Start", credits: "0 ECTS", status: "completed" },
              { label: "Halfway", credits: "105 ECTS", status: "completed" },
              { label: "Current", credits: "139 ECTS", status: "current" },
              { label: "Graduation", credits: "210 ECTS", status: "upcoming" }
            ]
          }
        },
        {
          degree: "Cyber Master",
          school: "Management Institute Finland",
          logo: "/mif-logo.svg",
          period: "2024 - 2026",
          status: "completed",
          description: "Comprehensive cybersecurity specialist professional program."
        },
        {
          degree: "Bachelor of Business Administration (BBA) – IT",
          school: "South-Eastern Finland University of Applied Sciences (XAMK)",
          logo: "/xamk-logo.svg",
          period: "2025 - 2026",
          status: "completed",
          description: "BBA degree studies in Business Information Technology majoring in Software Development. Built strong core competencies in programming and application development prior to transferring to deepen ICT infrastructure and cloud specialization."
        },
        {
          degree: "Vocational Qualification in ICT (Systems Specialist)",
          school: "Amiedu",
          logo: "/amiedu-logo.svg",
          period: "2018 - 2019",
          status: "completed",
          description: "Vocational qualification focused on network systems and administration."
        }
      ],
      certificates: [
        {
          title: "Microsoft 365 Certified: Fundamentals (MS-900)",
          issuer: "Microsoft",
          date: "2020",
          id: "MS-900",
          badge: "/microsoft-365-fundamentals-badge.svg",
          url: "https://www.credly.com/badges/4a5a96d9-5d5a-49b5-8cc3-87f3130a34b3"
        },
        {
          title: "Microsoft Power Platform Fundamentals",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-pp-fundamentals.svg",
          url: "https://ek-msc-citizen-develop1.web.app/graphics/icons/pp-fundamentals-badge.png"
        },
        {
          title: "Practical AI",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-practical-ai.svg",
          url: "https://ek-msc-practical-ai.web.app/graphics/icons/practical-ai-badge.png"
        },
        {
          title: "Cybersecurity Architect",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-cybersecurity-architect.svg",
          url: "https://ek-msc-cybersecurity-architect.web.app/graphics/icons/kamk-cybersecurity-architect-badge.png"
        },
        {
          title: "Azure Security Technologies",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-azure-security.svg",
          url: "https://ek-msc-azure-security.web.app/graphics/icons/kamk-azure-security-technologies-badge.png"
        },
        {
          title: "Azure Administrator",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-azure-administrator.svg",
          url: "https://ek-msc-azure-administrator.web.app/graphics/icons/kamk-azure-administrator-badge.png"
        },
        {
          title: "Cybersecurity Fundamentals",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-cybersecurity-fundamentals.svg",
          url: "https://ek-msc-cybersecurity-fundamentals.web.app/graphics/icons/kamk-cybersecurity-fundamentals-badge.png"
        },
        {
          title: "Azure Fundamentals",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-azure-fundamentals.svg",
          url: "https://ek-msc-azure-fundamentals.web.app/graphics/icons/kamk-azure-fundamentals-badge.png"
        },
        {
          title: "Elements of Cloud & Cybersecurity",
          issuer: "Microsoft Skills for Jobs",
          date: "2024",
          id: "Micro-credential",
          badge: "/cert-cloud-and-cybersecurity.svg",
          url: "https://ek-msc-cloud-and-cybersecurity.web.app/graphics/icons/kamk-elements-of-cloud-and-cybersecurity-badge.png"
        },
        {
          title: "Integration Academy",
          issuer: "Saranen Oy / Paulig Group Oy",
          date: "2023",
          id: "Software Integration"
        }
      ],
      closeModal: "Close",
      viewOriginal: "View Credential"
    },
    portfolio: {
      title: "Project Gallery",
      gallerySubtitle: "Selected projects spanning IT infrastructure, cloud platforms, IT administration, and cutting-edge tech.",
      allCategory: "All",
      categories: ["Infrastructure", "Cloud Services", "IT Administration", "Service Management", "Workstation Support", "Generative AI"],
      projects: [
        {
          id: "tietohallinto-koordinointi",
          title: "IT Administration & Stakeholder Coordination",
          category: "IT Administration",
          categoryKey: "Tietohallinto",
          image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
          description: "Cross-functional stakeholder coordination for new digital service deployments and ICT infrastructure modernization, including workplace equipment needs assessments.",
          details: "Within IT administration, I serve as a pivotal bridge between business stakeholders, end-users, and external ICT service providers and equipment vendors. I actively lead needs assessments and rollouts for new digital services, drive ICT infrastructure modernization initiatives, and govern workplace hardware procurement and lifecycle management. I ensure all solutions satisfy strict operational reliability and cybersecurity standards while empowering everyday user productivity.",
          tasks: [
            "Stakeholder liaison and coordination (business units, end-users, ICT partners)",
            "Needs assessment, evaluation, and rollout of new services & software",
            "Coordinating and supervising ICT infrastructure modernization initiatives",
            "Workplace hardware procurement, requirements mapping, and lifecycle governance",
            "Ensuring cybersecurity compliance and standard IT operating procedures"
          ],
          tags: ["IT Administration", "Stakeholders", "ICT Infra", "Procurement", "Needs Assessment", "Modernization"],
          link: "#",
          github: "#"
        },
        {
          id: "google-ai-studio-portfolio",
          title: "AI-Assisted Portfolio Web App",
          category: "Generative AI",
          categoryKey: "Generatiivinen AI",
          image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
          description: "This modern, responsive portfolio and resume web application was designed and built utilizing Google AI Studio and generative AI (vibe-coding & rapid prototyping).",
          details: "This portfolio and interactive resume web application was crafted as a passion project utilizing Google AI Studio and cutting-edge generative AI capabilities. It serves as a real-world demonstration of AI-assisted engineering and 'vibe-coding', combining high-level architectural prompting with clean implementation. Features include a modular React 19 and TypeScript foundation, seamless bilingual localization (Finnish/English), dynamic dark/light theming, and an A4-optimized print stylesheet for resume generation. Exploring generative AI tools as a hobby bridges technical IT administration with rapid, modern digital prototyping.",
          tasks: [
            "Rapid architecture and UI engineering via Google AI Studio",
            "Modular React 19, TypeScript, and Tailwind CSS tech stack",
            "Accessible bilingual localization (FI / EN) with in-place switching",
            "Specialized A4 print stylesheet for clean physical or PDF resume generation"
          ],
          tags: ["Google AI Studio", "Generative AI", "vibe-coding", "React", "TypeScript", "Tailwind CSS"],
          link: "#",
          github: "#"
        },
        {
          id: "it-infra-modernization",
          title: "IT Infrastructure Modernization",
          category: "Infrastructure",
          categoryKey: "Infrastruktuuri",
          image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
          description: "Transitioning to modern cloud solutions for seamless file collaboration, decommissioning legacy systems with poor access control, coordinating server changes from an IT administration perspective, and training staff on SaaS tools at Orton Oy.",
          details: "At Orton Oy, modern cloud-based solutions were deployed to streamline file collaboration and decommission traditional, less secure legacy setups that were outdated, cumbersome, and notoriously difficult to govern regarding cybersecurity and access management. For server infrastructure modifications, my role centered strictly on the IT administration perspective: coordinating architectural shifts with external IT service partners and actively training staff in adopting and utilizing modern SaaS productivity tools.",
          tasks: [
            "Implementation of modern cloud solutions for file sharing and collaboration",
            "Decommissioning cumbersome legacy systems with rigid, difficult-to-control access permissions",
            "Strengthening cybersecurity and centralized access management",
            "Coordinating server environment modifications with external IT partners from an IT administration perspective",
            "Hands-on staff training and user enablement across modern SaaS applications"
          ],
          tags: ["Orton", "Cloud Transition", "SaaS", "IT Administration", "Access Control", "Staff Training", "IT Infra"],
          link: "#",
          github: "#"
        },
        {
          id: "azure-logic-apps",
          title: "Azure Logic Apps Integrations",
          category: "Cloud Services",
          categoryKey: "Pilvipalvelut",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
          description: "Monitoring, authoring, and testing global integration workflows on the Azure cloud platform.",
          details: "Architected and maintained mission-critical integration workflows using Azure Logic Apps. The role encompassed integration schema design, rigorous testing, and real-time monitoring. Also utilized Azure Function Apps for customized business logic, enhancing Paulig's operations.",
          tasks: [
            "Logic Apps workflow architecture and deployment",
            "Function Apps development (C# / JavaScript)",
            "Integration pipeline telemetry and debugging",
            "API endpoint and gateway management"
          ],
          tags: ["Azure", "Logic Apps", "Paulig"],
          link: "#",
          github: "#"
        },
        {
          id: "secure-print",
          title: "Secure Print Infrastructure",
          category: "Service Management",
          categoryKey: "Palvelunhallinta",
          image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1200&q=80",
          description: "Deployment, fleet administration, and monitoring of secure enterprise printing solutions across client organizations.",
          details: "Administered enterprise secure print architectures across diverse client installations. Scope encompassed print server provisioning, multifunction device integration, and seamless user identity synchronization with Active Directory.",
          tasks: [
            "Secure print server deployments (PaperCut, etc.)",
            "Multifunction device network onboarding and security",
            "Active Directory identity and permission integration",
            "End-user training and specialized support"
          ],
          tags: ["Tier 2 Support", "OIF", "Security"],
          link: "#",
          github: "#"
        },
        {
          id: "m365-intune",
          title: "M365 & Intune Deployment",
          category: "Workstation Support",
          categoryKey: "Työasematuki",
          image: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=1200&q=80",
          description: "M365 cloud transitions for partner companies, building SharePoint sites and access management, infrastructure security, zero-touch Microsoft Autopilot and Intune MDM rollouts, and remote/on-site user support.",
          details: "Participated in the M365 migration and cloud service rollout for multiple partner organizations. Scope involved provisioning SharePoint environments, enforcing robust role-based access controls, auditing and securing endpoints and infrastructure, and delivering prompt end-user support both remotely and on-site whenever needed. Pioneered and implemented then-cutting-edge solutions for client firms, including Microsoft Autopilot for zero-touch hardware provisioning and Microsoft Intune MDM for streamlined device lifecycle management and strict endpoint security across modern work environments.",
          tasks: [
            "M365 cloud migrations and tenant rollouts across partner organizations",
            "Provisioning SharePoint architectures with granular, role-based access permissions",
            "Auditing and maintaining client hardware and infrastructure cybersecurity",
            "Zero-touch automated deployment setups with Microsoft Autopilot",
            "Microsoft Intune MDM configuration and comprehensive mobile device lifecycle management",
            "End-user guidance and tier 1/2 troubleshooting both remotely and on-premise"
          ],
          tags: ["M365", "Microsoft Intune", "Windows Autopilot", "SharePoint", "MDM", "Access Control", "Desktop Support", "Security"],
          link: "#",
          github: "#"
        }
      ],
      projectDescription: "Project Description",
      keyTasksTitle: "Key Tasks & Responsibilities",
      keyTasks: [],
      backToGallery: "Back to project gallery",
      prevProject: "Previous project",
      nextProject: "Next project",
      overviewTitle: "Project Overview",
      technologiesTitle: "Technologies & Keywords",
      viewFullImage: "View image full size",
      viewProject: "View Case Study",
      categoryLabel: "Category",
      focusLabel: "Primary Focus",
      focusValue: "IT Infrastructure & Digitalization"
    },
    footer: {
      rights: "All rights reserved.",
      madeWith: "Crafted",
      using: "using React & Tailwind"
    }
  }
};
